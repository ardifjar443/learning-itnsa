<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class InertiaPageTest extends TestCase
{
    public function test_halaman_uji_dirender_melalui_inertia(): void
    {
        $this->withoutVite();

        $this->get('/uji-inertia')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('InertiaCheck')
                ->where('laravelVersion', app()->version()));
    }
}
