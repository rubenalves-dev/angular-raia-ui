import { Service, signal } from '@angular/core';

@Service({ autoProvided: false })
export class TooltipContextService {
    private readonly _active = signal(false);
    readonly active = this._active.asReadonly();

    private resetTimer: ReturnType<typeof setTimeout> | null = null;
    private readonly resetDelay = 800;

    activate() {
        this._active.set(true);
        this.scheludeReset();
    }

    keepAlive() {
        if (this._active()) {
            this.scheludeReset();
        }
    }

    private scheludeReset() {
        if (this.resetTimer) clearTimeout(this.resetTimer);
        this.resetTimer = setTimeout(() => {
            this._active.set(false);
            this.resetTimer = null;
        }, this.resetDelay);
    }
}
