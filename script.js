const checkboxes = document.querySelectorAll('.toggle-checkbox');

checkboxes.forEach((checkbox) => {
    const updateVisibility = () => {
        const paragraph = checkbox.closest('.item').querySelector('.content');
        
        if (checkbox.checked) {
            paragraph.classList.remove('hidden');
        } else {
            paragraph.classList.add('hidden');
        }
    };

    updateVisibility();

    checkbox.addEventListener('change', updateVisibility);
});