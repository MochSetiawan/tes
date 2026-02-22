<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight CORS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include 'connect.php';

// 1. Fungsi untuk membuat password random (8 karakter: huruf & angka)
function generateRandomPassword($length = 8) {
    $characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    $charactersLength = strlen($characters);
    $randomString = '';
    for ($i = 0; $i < $length; $i++) {
        $randomString .= $characters[random_int(0, $charactersLength - 1)];
    }
    return $randomString;
}

// 2. Menangkap input dari Frontend React
//    Frontend sekarang mengirim: package, speed, duration, price, code
$data = json_decode(file_get_contents('php://input'), true);

// Validasi: pastikan data yang dibutuhkan ada
if (!$data || !isset($data['code'])) {
    echo json_encode(["status" => "failed", "message" => "Data tidak lengkap"]);
    exit();
}

// Ambil kode paket dari frontend (contoh: "Pro_1m", "Basic_1h", "Ultra_4h")
$packageCode = $data['code'];
$packageName = isset($data['package']) ? $data['package'] : '';
$packageSpeed = isset($data['speed']) ? $data['speed'] : '';
$packageDuration = isset($data['duration']) ? $data['duration'] : '';

// 3. Tentukan Profil Mikrotik, Limit Waktu, & Harga berdasarkan KODE PAKET
$mikrotikProfile = "Basic";
$limitUptime = "1h";
$price = 5000;

switch ($packageCode) {
    // ================= PAKET BASIC =================
    case "Basic_1h":  $mikrotikProfile = "Basic"; $limitUptime = "1h";  $price = 5000; break;
    case "Basic_2h":  $mikrotikProfile = "Basic"; $limitUptime = "2h";  $price = 10000; break;
    case "Basic_4h":  $mikrotikProfile = "Basic"; $limitUptime = "4h";  $price = 15000; break;
    case "Basic_1m":  $mikrotikProfile = "Basic"; $limitUptime = "30d"; $price = 100000; break;

    // ================= PAKET PRO ===================
    case "Pro_1h":    $mikrotikProfile = "Pro";   $limitUptime = "1h";  $price = 10000; break;
    case "Pro_2h":    $mikrotikProfile = "Pro";   $limitUptime = "2h";  $price = 20000; break;
    case "Pro_4h":    $mikrotikProfile = "Pro";   $limitUptime = "4h";  $price = 30000; break;
    case "Pro_1m":    $mikrotikProfile = "Pro";   $limitUptime = "30d"; $price = 200000; break;

    // ================= PAKET ULTRA =================
    case "Ultra_1h":  $mikrotikProfile = "Ultra"; $limitUptime = "1h";  $price = 20000; break;
    case "Ultra_2h":  $mikrotikProfile = "Ultra"; $limitUptime = "2h";  $price = 40000; break;
    case "Ultra_4h":  $mikrotikProfile = "Ultra"; $limitUptime = "4h";  $price = 60000; break;
    case "Ultra_1m":  $mikrotikProfile = "Ultra"; $limitUptime = "30d"; $price = 400000; break;

    default:
        // Kode paket tidak dikenal, tolak transaksi
        echo json_encode(["status" => "failed", "message" => "Paket tidak valid: " . $packageCode]);
        exit();
}

// Eksekusi ke Mikrotik
if ($API->connect($ip_mikrotik, $user_api, $pass_api)) {
    
    $user_voucher = "KRAKEN-" . random_int(1000, 9999); 
    $pass_voucher = generateRandomPassword(8);
    
    // 4. Perintah ke Mikrotik buat bikin user internet
    $API->comm("/ip/hotspot/user/add", array(
          "name"         => $user_voucher,
          "password"     => $pass_voucher,
          "profile"      => $mikrotikProfile,
          "limit-uptime" => $limitUptime
    ));
    $API->disconnect();

    // ========================================================
    // 5. Catat Bon Transaksi ke Database MariaDB
    // ========================================================
    $conn = new mysqli($db_host, $db_user, $db_pass, $db_name);
    
    if (!$conn->connect_error) {
        $order_id = "TRX-" . time() . "-" . random_int(100, 999);
        $status = "success";
        
        $stmt = $conn->prepare("INSERT INTO transactions (order_id, voucher_code, plan_name, duration, speed, price, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("sssssds", $order_id, $user_voucher, $packageCode, $packageDuration, $packageSpeed, $price, $status);
        $stmt->execute();
        $stmt->close();
    }
    $conn->close();
    // ========================================================
    
    // 6. Kasih balikan ke React
    echo json_encode([
        "status"   => "success", 
        "package"  => $packageCode,
        "plan"     => $packageName,
        "speed"    => $packageSpeed,
        "duration" => $packageDuration,
        "profile"  => $mikrotikProfile,
        "limit"    => $limitUptime, 
        "price"    => $price,
        "voucher"  => $user_voucher,
        "password" => $pass_voucher
    ]);
    
} else {
    echo json_encode(["status" => "failed", "message" => "Gagal konek Mikrotik"]);
}
?>
