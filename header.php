<?php
// header.php - shared top layout. Expects $pageTitle from index.php.
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($pageTitle) ?></title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>

<nav class="navbar sticky-top">
    <div class="container">
        <a class="navbar-brand d-flex align-items-center" href="index.php">
            <img src="images/logo.png" alt="bake'd logo" class="brand-logo">
            <span class="brand-name">bake'd<span>.</span></span>
        </a>
        <span class="nav-note d-none d-sm-inline">Pastry Catalog</span>
    </div>
</nav>

<section class="page-intro text-center">
    <div class="container">
        <h1>Fresh from the Oven</h1>
        <p>Check what's available today before you order.</p>
    </div>
</section>
