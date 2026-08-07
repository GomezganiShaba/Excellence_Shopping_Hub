<?php

namespace App\Http\Controllers\Api\Settings;

use App\Http\Controllers\Controller;
use App\Models\SystemSetting;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SystemSettingsController extends Controller
{
    public function index(Request $request)
    {
        $query = SystemSetting::query()->orderBy('group')->orderBy('key');

        if ($group = $request->string('group')->trim()->value()) {
            $query->where('group', $group);
        }

        return response()->json(['settings' => $query->get()]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        $setting = SystemSetting::create($data);

        return response()->json(['setting' => $setting], 201);
    }

    public function show(SystemSetting $systemSetting)
    {
        return response()->json(['setting' => $systemSetting]);
    }

    public function update(Request $request, SystemSetting $systemSetting)
    {
        $data = $this->validated($request, false);
        $systemSetting->update($data);

        return response()->json(['setting' => $systemSetting->fresh()]);
    }

    public function destroy(SystemSetting $systemSetting)
    {
        $systemSetting->delete();

        return response()->noContent();
    }

    private function validated(Request $request, bool $creating = true): array
    {
        return $request->validate([
            'group' => [$creating ? 'required' : 'sometimes', 'string', 'max:100'],
            'key' => [
                $creating ? 'required' : 'sometimes',
                'string',
                'max:100',
                $creating ? 'unique:system_settings,key' : Rule::unique('system_settings', 'key')->ignore($request->route('systemSetting')),
            ],
            'value' => [$creating ? 'required' : 'sometimes', 'nullable', 'string'],
            'type' => [$creating ? 'required' : 'sometimes', Rule::in(['string', 'integer', 'boolean', 'array', 'json'])],
            'description' => ['nullable', 'string', 'max:1000'],
            'is_public' => ['sometimes', 'boolean'],
            'is_encrypted' => ['sometimes', 'boolean'],
            'metadata' => ['nullable', 'array'],
        ]);
    }
}

