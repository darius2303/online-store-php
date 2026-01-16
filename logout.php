<?php
session_start();
session_unset();
session_destroy();
setcookie('isLoggedIn', '', time() - 3600, "/");
header('Location: index.html?message=logoutsuccess');
unset($_SESSION['user_name']);
unset($_SESSION['isLoggedIn']);
session_destroy();
exit();
?>