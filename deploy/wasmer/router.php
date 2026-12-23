<?php

// Server bawaan PHP menjawab 404 untuk alamat berakhiran .png dan sejenisnya (/media/..),
// padahal itu rute Laravel. Berkas yang ada dikirim apa adanya, sisanya ke Laravel.
$public = dirname(__DIR__, 2).'/laravel-public';
$path = rawurldecode((string) parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));

if ($path !== '/' && is_file($public.$path)) {
    return false;
}

require $public.'/index.php';
