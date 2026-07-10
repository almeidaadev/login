<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?=
            $_GET["page"] ? "Registrar" : "Entrar";

            ?></title>
    <link rel="stylesheet" href="./assets/css/style.css?v=<?= time(); ?>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Sora:wght@400;500;600;700&display=swap" rel="stylesheet">

</head>

<body>

    <div class="wrap">
        <div class="tag">sistema online</div>

        <?php
        if ($_GET["page"] == "register") {
            require "./pages/register.php";
        } else {
            require "./pages/login.php";
        }
        ?>
    </div>

    <div class="toast" id="toast"></div>
    <script src="./assets/js/index.js"></script>
</body>

</html>