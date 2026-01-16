function getCookie(name) {
    let cookieArr = document.cookie.split(";");
    for (let i = 0; i < cookieArr.length; i++) {
        let cookiePair = cookieArr[i].split("=");
        if (name === cookiePair[0].trim()) {
            return decodeURIComponent(cookiePair[1]);
        }
    }
    return null;
}

document.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = getCookie('isLoggedIn') === 'true';

    const profileLink = document.querySelector('#profileDropdown > a');
    const profileDropdownContent = document.querySelector('#profileDropdown .dropdown-content');
    const profileDropdownContentText = document.querySelector('#profileDropdown .dropdown-content p');

    if (isLoggedIn) {
        fetch('get_username.php') 
        .then(response => response.json())
        .then(data => {
          if (data.success) {
            profileDropdownContentText.innerText = 'Welcome, ' + data.username + '!';
          } else {
            console.error("Failed to retrieve username:", data.error);
          }
        })
        .catch(error => {
          console.error("Error fetching username:", error);
        });
        profileLink.removeAttribute('href');
        profileLink.addEventListener('mouseover', (event) => {
            event.preventDefault();
            profileDropdownContent.style.display = 'block';
        });
        profileLink.addEventListener('mouseleave', (event) => {
            event.preventDefault();
            setTimeout(() => {
                if (!profileDropdownContent.matches(':hover')) {
                    profileDropdownContent.style.display = 'none';
                }
            }, 100);
        });
        profileDropdownContent.addEventListener('mouseleave', (event) => {
            event.preventDefault();
            profileDropdownContent.style.display = 'none';
        });
        profileDropdownContent.addEventListener('mouseover', (event) => {
            event.preventDefault();
            profileDropdownContent.style.display = 'block';
        });
    } else {
        profileDropdownContent.style.display = 'none';
        profileLink.href = 'login.html';
    }
});


