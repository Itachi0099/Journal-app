// Emoji Picker Integration
document.addEventListener('DOMContentLoaded', function() {
    const emojiTrigger = document.getElementById('emojiTrigger');
    const contentTextarea = document.getElementById('content');
    let picker = null;

    if (emojiTrigger && contentTextarea) {
        // Initialize Emoji Mart Picker
        picker = new EmojiMart.Picker({
            onEmojiSelect: function(emoji) {
                // Get cursor position
                const start = contentTextarea.selectionStart;
                const end = contentTextarea.selectionEnd;
                const text = contentTextarea.value;
                
                // Insert emoji at cursor position
                const newText = text.substring(0, start) + emoji.native + text.substring(end);
                contentTextarea.value = newText;
                
                // Move cursor after emoji
                const newCursorPos = start + emoji.native.length;
                contentTextarea.setSelectionRange(newCursorPos, newCursorPos);
                
                // Focus back on textarea
                contentTextarea.focus();
            },
            theme: document.documentElement.getAttribute('data-theme') || 'light',
            set: 'native',
            autoFocus: false,
            showPreview: false,
            showSkinTones: false,
            emojiSize: 20,
            maxFrequentRows: 3,
        });

        const pickerElement = document.getElementById('emojiPicker');
        pickerElement.appendChild(picker);

        // Toggle emoji picker
        emojiTrigger.addEventListener('click', function(e) {
            e.stopPropagation();
            const isVisible = pickerElement.style.display === 'block';
            pickerElement.style.display = isVisible ? 'none' : 'block';
        });

        // Close picker when clicking outside
        document.addEventListener('click', function(e) {
            if (!pickerElement.contains(e.target) && e.target !== emojiTrigger) {
                pickerElement.style.display = 'none';
            }
        });

        // Update picker theme when app theme changes
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.attributeName === 'data-theme') {
                    const newTheme = document.documentElement.getAttribute('data-theme') || 'light';
                    picker.updateProps({ theme: newTheme });
                }
            });
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme']
        });
    }
});