<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductImageController extends Controller
{
    public function index(Product $product): JsonResponse
    {
        $images = $product->images()
            ->orderByDesc('is_primary')
            ->orderBy('sort_order')
            ->get()
            ->map(function (ProductImage $image) {
                return [
                    'id' => $image->id,
                    'path' => $image->path,
                    'url' => url(Storage::url($image->path)),
                    'alt' => $image->alt,
                    'sort_order' => $image->sort_order,
                    'is_primary' => (bool) $image->is_primary,
                    'created_at' => $image->created_at,
                ];
            });

        return response()->json($images);
    }

    public function store(Request $request, Product $product): JsonResponse
    {
        $validated = $request->validate([
            'images' => ['required', 'array', 'min:1'],
            'images.*' => ['required', 'file', 'image', 'max:5120'],
            'is_primary' => ['sometimes', 'boolean'],
        ]);

        $isPrimary = (bool) ($validated['is_primary'] ?? false);

        $created = [];
        foreach ($validated['images'] as $file) {
            $path = $file->store("products/{$product->id}", 'public');

            $created[] = $product->images()->create([
                'path' => $path,
                'alt' => null,
                'sort_order' => 0,
                'is_primary' => false,
            ]);
        }

        if ($isPrimary && count($created) > 0) {
            $product->images()->update(['is_primary' => false]);
            $created[0]->update(['is_primary' => true]);
        }

        $response = collect($created)->map(function (ProductImage $image) {
            return [
                'id' => $image->id,
                'path' => $image->path,
                'url' => url(Storage::url($image->path)),
                'alt' => $image->alt,
                'sort_order' => $image->sort_order,
                'is_primary' => (bool) $image->is_primary,
                'created_at' => $image->created_at,
            ];
        });

        return response()->json($response, 201);
    }

    public function destroy(Product $product, ProductImage $image): JsonResponse
    {
        if ($image->product_id !== $product->id) {
            return response()->json(['message' => 'Image does not belong to this product.'], 404);
        }

        Storage::disk('public')->delete($image->path);
        $image->delete();

        return response()->json(null, 204);
    }
}