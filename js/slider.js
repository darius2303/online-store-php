(function() {
    var counter = 1;
    setInterval(function() {
        document.getElementById('radio' + counter).checked = true;
        document.getElementById('radio2-' + counter).checked = true; 
        counter++;
        if (counter > 4) {
            counter = 1;
        }
    }, 5000);

    var radioButtons = document.querySelectorAll('input[name="radio-btn"]');
    var radioButtons2 = document.querySelectorAll('input[name="radio-btn-2"]');

    radioButtons.forEach(function(radioButton, index) {
        radioButton.addEventListener('click', function() {
            var index = parseInt(this.id.replace('radio', ''));
            counter = index;
            radioButtons2[index - 1].checked = true; 
        });
    });

    radioButtons2.forEach(function(radioButton, index) {
        radioButton.addEventListener('click', function() {
            var index = parseInt(this.id.replace('radio2-', ''));
            counter = index;
            radioButtons[index - 1].checked = true; 
        });
    });
})();