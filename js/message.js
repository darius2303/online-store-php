function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

var message = getUrlParameter('message');
if (message === 'success') {
    var successMessage = document.createElement('div');
    successMessage.innerHTML = "<p>Sign in successful!</p>";
    successMessage.style.backgroundColor = "limegreen";
    successMessage.style.position = "fixed";
    successMessage.style.top = "20px";
    successMessage.style.left = "20px";
    successMessage.style.opacity = "80%";
    successMessage.style.borderRadius = "5px";
    successMessage.style.padding = "10px 20px";
    successMessage.style.zIndex = "1000";
    document.body.appendChild(successMessage);
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}

if (message === 'signupsuccess') {
    var successMessage = document.createElement('div');
    successMessage.innerHTML = "<p>Sign up successful, please log in!</p>";
    successMessage.style.backgroundColor = "limegreen";
    successMessage.style.position = "fixed";
    successMessage.style.top = "20px";
    successMessage.style.left = "20px";
    successMessage.style.opacity = "80%";
    successMessage.style.borderRadius = "5px";
    successMessage.style.padding = "10px 20px";
    successMessage.style.zIndex = "1000";
    document.body.appendChild(successMessage);
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}

if (message === 'logoutsuccess') {
    var successMessage = document.createElement('div');
    successMessage.innerHTML = "<p>You have successfully sigend out!</p>";
    successMessage.style.backgroundColor = "limegreen";
    successMessage.style.position = "fixed";
    successMessage.style.top = "20px";
    successMessage.style.left = "20px";
    successMessage.style.opacity = "80%";
    successMessage.style.borderRadius = "5px";
    successMessage.style.padding = "10px 20px";
    successMessage.style.zIndex = "1000";
    document.body.appendChild(successMessage);
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}

if (message === 'checkout') {
    var successMessage = document.createElement('div');
    successMessage.innerHTML = "<p>You have successfully placed the order!</p>";
    successMessage.style.backgroundColor = "limegreen";
    successMessage.style.position = "fixed";
    successMessage.style.top = "20px";
    successMessage.style.left = "20px";
    successMessage.style.opacity = "80%";
    successMessage.style.borderRadius = "5px";
    successMessage.style.padding = "10px 20px";
    successMessage.style.zIndex = "1000";
    document.body.appendChild(successMessage);
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}

if (message === 'invalidpassword') {
    var successMessage = document.createElement('div');
    successMessage.innerHTML = "<p>Invalid password, please try again!</p>";
    successMessage.style.backgroundColor = "red";
    successMessage.style.position = "fixed";
    successMessage.style.top = "20px";
    successMessage.style.left = "20px";
    successMessage.style.opacity = "80%";
    successMessage.style.borderRadius = "5px";
    successMessage.style.padding = "10px 20px";
    successMessage.style.zIndex = "1000";
    document.body.appendChild(successMessage);
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}

if (message === 'nouseremail') {
    var successMessage = document.createElement('div');
    successMessage.innerHTML = "<p>No user found with that email!</p>";
    successMessage.style.backgroundColor = "red";
    successMessage.style.position = "fixed";
    successMessage.style.top = "20px";
    successMessage.style.left = "20px";
    successMessage.style.opacity = "80%";
    successMessage.style.borderRadius = "5px";
    successMessage.style.padding = "10px 20px";
    successMessage.style.zIndex = "1000";
    document.body.appendChild(successMessage);
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}
