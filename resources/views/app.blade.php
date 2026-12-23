<!DOCTYPE html>
<html lang="id" data-theme="light">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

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
