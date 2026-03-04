let halted = false;
let counter = 0;

// Listen for commands from main thread
self.addEventListener('message', (e) => {
    const cmd = e.data;
    if (cmd === 'Stop') {
        self.close(); // terminate the worker
    } else if (cmd === 'Halt') {
        halted = true;
    } else if (cmd === 'Continue') {
        halted = false;
    }
});

// Simple activity loop
function loop() {
    if (!halted) {
        counter++;
        self.postMessage({type: 'tick', value: counter});
    }
    setTimeout(loop, 1000); // tick every second
}

loop();
