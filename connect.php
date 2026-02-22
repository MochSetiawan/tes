<?php
// ========================================================
// KONFIGURASI MIKROTIK API
// ========================================================
// Sesuaikan dengan IP dan kredensial Mikrotik kamu
$ip_mikrotik = "192.168.10.1";   // IP Router Mikrotik
$user_api    = "admin";           // Username API Mikrotik
$pass_api    = "";                // Password API Mikrotik (kosong jika belum diset)

// ========================================================
// KONFIGURASI DATABASE MariaDB
// ========================================================
$db_host = "localhost";
$db_user = "kraken_admin";
$db_pass = "Kraken123!";
$db_name = "kraken_db";

// ========================================================
// LOAD ROUTEROS API CLASS
// ========================================================
// Pastikan file routeros_api.class.php ada di folder yang sama
require_once('routeros_api.class.php');

$API = new RouterosAPI();
$API->debug = false; // Set true untuk debugging koneksi Mikrotik
?>
