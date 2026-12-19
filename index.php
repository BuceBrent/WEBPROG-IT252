<?php
// ---------- Data ----------
$products = [
    [
        'name' => 'Vanilla Lemon Cupcake with Blueberries',
        'category' => 'Cupcakes',
        'price' => 60.00,
        'stock' => 14,
        'image' => 'images/product1.jpg',
        'description' => 'A soft vanilla cupcake with a hint of lemon, topped with fresh blueberries.',
    ],
    [
        'name' => 'Chocolate Cupcake with KitKat',
        'category' => 'Cupcakes',
        'price' => 55.00,
        'stock' => 4,
        'image' => 'images/product2.jpg',
        'description' => 'A rich chocolate cupcake topped with crunchy KitKat pieces.',
    ],
    [
        'name' => 'Blueberry Muffin with Streusel',
        'category' => 'Muffins',
        'price' => 75.00,
        'stock' => 10,
        'image' => 'images/product3.jpg',
        'description' => 'A tender muffin filled with juicy blueberries and a crunchy streusel top.',
    ],
    [
        'name' => 'Biscoff Donut',
        'category' => 'Donuts',
        'price' => 35.00,
        'stock' => 0,
        'image' => 'images/product4.jpg',
        'description' => 'A fluffy donut coated with creamy Biscoff spread.',
    ],
    [
        'name' => 'Silvanas',
        'category' => 'Filipino Favorites',
        'price' => 35.00,
        'stock' => 20,
        'image' => 'images/product5.jpg',
        'description' => 'A frozen cookie sandwich with buttery layers and creamy filling.',
    ],
    [
        'name' => 'Pork Floss',
        'category' => 'Savory',
        'price' => 40.00,
        'stock' => 3,
        'image' => 'images/product6.jpg',
        'description' => 'A soft and savory pastry topped with flavorful pork floss.',
    ],
    [
        'name' => 'Caramel Cupcake',
        'category' => 'Cupcakes',
        'price' => 50.00,
        'stock' => 8,
        'image' => 'images/product7.jpg',
        'description' => 'A soft, moist cupcake with a sweet and buttery caramel flavor.',
    ],
    [
        'name' => 'Cream Puff',
        'category' => 'Pastries',
        'price' => 30.00,
        'stock' => 5,
        'image' => 'images/product8.jpg',
        'description' => 'A light and airy pastry filled with smooth, sweet cream.',
    ],
    [
        'name' => 'Cheesy Ensaymada with Salted Egg',
        'category' => 'Filipino Favorites',
        'price' => 40.00,
        'stock' => 12,
        'image' => 'images/product9.jpg',
        'description' => 'A buttery ensaymada topped with melted cheese and salted egg.',
    ],
    [
        'name' => 'Double Chocolate Chip Cookies',
        'category' => 'Cookies',
        'price' => 35.00,
        'stock' => 18,
        'image' => 'images/product10.jpg',
        'description' => 'A chewy chocolate cookie loaded with chocolate chips.',
    ],
];

// ---------- Functions ----------
function formatPrice($amount)
{
    return '₱' . number_format($amount, 2);
}

function getInventorySummary($products)
{
    $totalUnits = 0;
    $totalValue = 0;
    $outOfStock = 0;

    foreach ($products as $product) {
        $totalUnits += $product['stock'];
        $totalValue += $product['price'] * $product['stock'];
        if ($product['stock'] === 0) {
            $outOfStock++;
        }
    }

    return [
        'units'      => $totalUnits,
        'value'      => $totalValue,
        'outOfStock' => $outOfStock,
    ];
}

$summary   = getInventorySummary($products);
$pageTitle = "bake'd | Pastry Catalog";

require 'header.php';
?>

<main class="container section-padding">

    <!-- Summary -->
    <section class="row g-3 mb-5">
        <div class="col-sm-4">
            <div class="summary-box">
                <p>Products listed</p>
                <h3><?= count($products) ?></h3>
            </div>
        </div>
        <div class="col-sm-4">
            <div class="summary-box">
                <p>Total pieces available</p>
                <h3><?= $summary['units'] ?></h3>
            </div>
        </div>
        <div class="col-sm-4">
            <div class="summary-box">
                <p>Total inventory value</p>
                <h3><?= formatPrice($summary['value']) ?></h3>
            </div>
        </div>
    </section>

    <!-- Product cards -->
    <section class="row g-4">
        <?php foreach ($products as $product): ?>
            <?php
                if ($product['stock'] === 0) {
                    $badgeText  = 'Out of Stock';
                    $badgeClass = 'text-bg-danger';
                } elseif ($product['stock'] <= 5) {
                    $badgeText  = 'Low Stock';
                    $badgeClass = 'text-bg-warning';
                } else {
                    $badgeText  = 'In Stock';
                    $badgeClass = 'text-bg-success';
                }
            ?>
            <div class="col-md-6 col-lg-4">
                <div class="card product-card h-100 <?= $product['stock'] === 0 ? 'sold-out' : '' ?>">
                    <img src="<?= htmlspecialchars($product['image']) ?>"
                         class="card-img-top"
                         alt="<?= htmlspecialchars($product['name']) ?>">

                    <div class="card-body d-flex flex-column">
                        <span class="category"><?= htmlspecialchars($product['category']) ?></span>
                        <h5 class="card-title mt-1"><?= htmlspecialchars($product['name']) ?></h5>
                        <p class="card-text"><?= htmlspecialchars($product['description']) ?></p>

                        <div class="mt-auto">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <strong class="price"><?= formatPrice($product['price']) ?>/pc</strong>
                                <span class="badge rounded-pill <?= $badgeClass ?>"><?= $badgeText ?></span>
                            </div>
                            <small class="stock-count"><?= $product['stock'] ?> left</small>
                        </div>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>
    </section>

</main>

<?php require 'footer.php'; ?>
