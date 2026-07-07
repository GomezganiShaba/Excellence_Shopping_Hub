<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        $name = $this->faker->unique()->words(3, true);
        $costPrice = $this->faker->randomFloat(2, 5, 500);
        $markup = $this->faker->randomFloat(2, 1.2, 2.5);

        return [
            'sku' => 'SKU-' . Str::upper(Str::random(8)),
            'name' => $name,
            'slug' => Str::slug($name),
            'description' => $this->faker->paragraphs(3, true),
            'specifications' => [
                'brand' => $this->faker->company(),
                'model' => $this->faker->bothify('Model-###'),
                'color' => $this->faker->colorName(),
                'material' => $this->faker->word(),
            ],
            'cost_price' => $costPrice,
            'selling_price' => $costPrice * $markup,
            'weight' => $this->faker->randomFloat(3, 0.1, 10),
            'dimensions' => [
                'length' => $this->faker->randomFloat(2, 1, 50),
                'width' => $this->faker->randomFloat(2, 1, 50),
                'height' => $this->faker->randomFloat(2, 1, 50),
                'unit' => 'cm',
            ],
            'images' => [
                $this->faker->imageUrl(640, 480, 'product'),
                $this->faker->imageUrl(640, 480, 'product'),
            ],
            'variants' => [
                ['name' => 'Size', 'options' => ['S', 'M', 'L', 'XL']],
                ['name' => 'Color', 'options' => ['Red', 'Blue', 'Green', 'Black']],
            ],
            'metadata' => [
                'rating' => $this->faker->randomFloat(1, 3, 5),
                'reviews_count' => $this->faker->numberBetween(0, 100),
            ],
            'stock_quantity' => $this->faker->numberBetween(0, 1000),
            'min_stock_level' => $this->faker->numberBetween(5, 50),
            'status' => $this->faker->randomElement(['active', 'inactive', 'discontinued']),
            'created_at' => $this->faker->dateTimeBetween('-2 years', 'now'),
            'updated_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }
}

