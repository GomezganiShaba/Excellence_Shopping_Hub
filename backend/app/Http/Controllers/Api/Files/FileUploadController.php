<?php

namespace App\Http\Controllers\Api\Files;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class FileUploadController extends Controller
{
    /** Store QC images on the configured Laravel disk; swap the disk to S3 in production. */
    public function store(Request $request)
    {
        $request->validate(['photo' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:10240']]);
        $path = $request->file('photo')->store('quality-control/'.now()->format('Y/m'), 'public');

        return response()->json(['path' => $path, 'url' => asset('storage/'.$path)], 201);
    }
}

