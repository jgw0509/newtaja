// Web Audio API based sound synthesizer
// No external assets required!

class SoundEngine {
    private ctx: AudioContext | null = null;
    private gainNode: GainNode | null = null;
    private isMuted: boolean = false;

    constructor() {
        // Initialize on first user interaction to handle autoplay policies
        try {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            if (AudioContextClass) {
                this.ctx = new AudioContextClass();
                this.gainNode = this.ctx.createGain();
                this.gainNode.connect(this.ctx.destination);
                // Set master volume
                this.gainNode.gain.value = 0.1;
            }
        } catch (e) {
            console.error("Web Audio API not supported", e);
        }
    }

    setMuted(muted: boolean) {
        this.isMuted = muted;
        if (this.gainNode) {
            // Smooth fade to avoid pops
            const currentTime = this.ctx?.currentTime || 0;
            this.gainNode.gain.cancelScheduledValues(currentTime);
            this.gainNode.gain.setTargetAtTime(muted ? 0 : 0.1, currentTime, 0.02);
        }
    }

    getMuted() {
        return this.isMuted;
    }

    private ensureContext() {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playType(error: boolean = false) {
        if (!this.ctx || !this.gainNode) return;
        this.ensureContext();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.gainNode!);

        if (error) {
            // Error sound: Low frequency saw/square
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.1);

            gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);

            osc.start();
            osc.stop(this.ctx.currentTime + 0.15);
        } else {
            // Typing click: High, short sine/triangle
            osc.type = 'triangle';
            // Randomize pitch slightly for realism
            const freq = 600 + Math.random() * 200;
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

            gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);

            osc.start();
            osc.stop(this.ctx.currentTime + 0.08);
        }
    }

    playSuccess() {
        if (!this.ctx || !this.gainNode) return;
        this.ensureContext();

        // Success chord/arpeggio
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6

        notes.forEach((freq, i) => {
            const osc = this.ctx!.createOscillator();
            const gain = this.ctx!.createGain();
            osc.connect(gain);
            gain.connect(this.gainNode!);

            osc.type = 'sine';
            osc.frequency.value = freq;

            const start = this.ctx!.currentTime + (i * 0.05);
            gain.gain.setValueAtTime(0, start);
            gain.gain.linearRampToValueAtTime(0.2, start + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.01, start + 0.4);

            osc.start(start);
            osc.stop(start + 0.4);
        });
    }

    playCorrect() {
        if (!this.ctx || !this.gainNode) return;
        this.ensureContext();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.gainNode!);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, this.ctx.currentTime); // A5
        gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.2);
    }
}

// Singleton instance
export const soundEngine = new SoundEngine();
