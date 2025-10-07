<?php
// ⚠️ Demo versiya – haqiqiy to‘lov uchun Payme integratsiyasi kerak
$product_id = $_GET['product_id'] ?? 0;

$products = json_decode(file_get_contents("products.json"), true);
$product = array_filter($products, fn($p) => $p['id'] == $product_id);
$product = array_values($product)[0] ?? null;

if (!$product) {
  die("Mahsulot topilmadi");
}

echo "
<html>
<head><title>To‘lov sahifasi</title></head>
<body style='text-align:center; font-family:sans-serif;'>
  <h1>{$product['name']}</h1>
  <p>Narxi: ".number_format($product['price'])." so‘m</p>
  <p>To‘lov tizimi: <b>Payme</b></p>
  <p><i>(Demo rejim)</i></p>
</body>
</html>
";
?>
