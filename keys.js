function initializeKeyboard() {
    const container = document.getElementById('keyboard-container');
    const rows = [
        ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
        ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
        ['z', 'x', 'c', 'v', 'b', 'n', 'm']
    ];

    rows.forEach(rowData => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'keyboard-row';
        rowData.forEach(keyChar => {
            const keyDiv = document.createElement('div');
            keyDiv.className = 'key';
            keyDiv.textContent = keyChar;
            keyDiv.addEventListener('click', () => {
                // Java-a kan function kan ko
                Android.processKey(keyChar);
            });
            rowDiv.appendChild(keyDiv);
        });
        container.appendChild(rowDiv);
    });
}