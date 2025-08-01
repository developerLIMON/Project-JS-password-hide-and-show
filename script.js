
let eyeIcon = document.getElementById('eyeicon');
let passWord = document.getElementById('password');

eyeIcon.onclick = function() {
    if (passWord.type === 'password') {
        passWord.type = 'text'; // 👁 Show password
        eyeIcon.src = 'img/eye-open.png'; // 👁‍🗨 Change icon to open eye
    } else {
        passWord.type = 'password'; // 🔒 Hide password
        eyeIcon.src = 'img/eye-close.png'; // 👁 Close eye icon
    }
}


