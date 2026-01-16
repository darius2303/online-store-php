<?php
session_start();

if (isset($_SESSION['user_name'])) {
  $username = $_SESSION['user_name'];
  echo json_encode(array('success' => true, 'username' => $username));
  exit();
} else {
  echo json_encode(array('success' => false, 'error' => 'Username not found in session'));
  exit();
}
?>