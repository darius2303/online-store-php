<?php
session_start();
$servername = "localhost";
$username = "root"; 
$password = "";
$dbname = "login_db";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    if (isset($_POST['signUpName'])) {
        $name = $conn->real_escape_string($_POST['signUpName']);
        $email = $conn->real_escape_string($_POST['signUpEmail']);
        $password = $conn->real_escape_string($_POST['signUpPassword']);

        $sql = "INSERT INTO users (Username, Email, Password) VALUES ('$name', '$email', '$password')";

        if ($conn->query($sql) === TRUE) {
            header("Location: login.html?message=signupsuccess");
                exit();
        } else {
            echo "<div style='background-color: #ffe6e6; border: 1px solid #ff3333; padding: 15px; border-radius: 5px; font-family: Arial, sans-serif; color: #ff3333; margin: 20px 0; text-align: center;'>
            <p> Error: " . $conn->error . "</p>
            </div> <br>";
        }
    } elseif (isset($_POST['signInEmail'])) {
        $email = $conn->real_escape_string($_POST['signInEmail']);
        $password = $_POST['signInPassword'];

        $sql = "SELECT * FROM users WHERE Email = '$email'";
        $result = $conn->query($sql);

        if ($result->num_rows > 0) {
            $user = $result->fetch_assoc();
            if ($password === $user['Password']) {
                $_SESSION['user_name'] = $user['Username'];
                $_SESSION['isLoggedIn'] = true;
                setcookie('isLoggedIn', 'true', time() + (86400 * 30), "/");
                header("Location: index.html?message=success");
                exit();
            } else {
                header("Location: login.html?message=invalidpassword");
                exit();
            }
            
        } else {
            header("Location: login.html?message=nouseremail");
                exit();
        }
    }
}

$conn->close();
?>
