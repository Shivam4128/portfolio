type Listener = () => void;

const listeners = new Set<Listener>();
let isOpen = false;

function setIsOpen(nextValue: boolean): void {
    if (isOpen === nextValue) {
        return;
    }

    isOpen = nextValue;

    for (const listener of listeners) {
        listener();
    }
}

export function getIsCommandPaletteOpen(): boolean {
    return isOpen;
}

export function subscribeToCommandPalette(listener: Listener): () => void {
    listeners.add(listener);

    return function unsubscribe() {
        listeners.delete(listener);
    };
}

export function openCommandPalette(): void {
    setIsOpen(true);
}

export function closeCommandPalette(): void {
    setIsOpen(false);
}

export function toggleCommandPalette(): void {
    setIsOpen(isOpen === false);
}

export function getCommandPaletteShortcutLabel(): string {
    return /Mac|iPhone|iPad/.test(window.navigator.platform) === true ? "⌘K" : "Ctrl K";
}
