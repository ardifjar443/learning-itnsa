<!DOCTYPE html>
<html lang="id" data-theme="light">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#f3f7fb">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap">

        <script>
            try {
                if (localStorage.getItem('itnsa-theme') === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
            } catch (e) {}
        </script>

        @viteReactRefresh
        @vite('resources/js/inertia.jsx')
        @inertiaHead
    </head>
    <body>
        @inertia
    </body>
</html>
