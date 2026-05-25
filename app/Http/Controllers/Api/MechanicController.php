<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MechProfile;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MechanicController extends Controller
{
    /**
     * List nearby discoverable mechanics.
     *
     * GET /api/mechanics/nearby
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
            'radius_km' => ['sometimes', 'numeric', 'min:1', 'max:100'],
            'service_category_id' => ['sometimes', 'integer', 'exists:service_categories,id'],
            'car_brand_id' => ['sometimes', 'integer', 'exists:car_brands,id'],
        ]);

        $lat = (float) $validated['latitude'];
        $lng = (float) $validated['longitude'];
        $radiusKm = (float) ($validated['radius_km'] ?? 20);

        $query = MechProfile::discoverable($lat, $lng, $radiusKm)
            ->selectDistanceTo($lat, $lng);

        if ($request->filled('service_category_id')) {
            $query->whereHas('specializations', function ($q) use ($validated) {
                $q->where('service_category_id', $validated['service_category_id']);
            });
        }

        if ($request->filled('car_brand_id')) {
            $query->whereHas('carBrands', function ($q) use ($validated) {
                $q->where('car_brand_id', $validated['car_brand_id']);
            });
        }

        $mechanics = $query
            ->orderBy('distance_km')
            ->with(['user:id,name', 'specializations', 'carBrands'])
            ->paginate(15);

        return response()->json($mechanics);
    }
}
