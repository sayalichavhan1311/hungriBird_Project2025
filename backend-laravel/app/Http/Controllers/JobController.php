<?php

namespace App\Http\Controllers;

use App\Models\Job;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class JobController extends Controller
{
    public function index(Request $request)
    {
        try {
            $query = Job::active();

            // Search filter
            if ($request->has('search') && $request->search) {
                $query->search($request->search);
            }

            // Type filter
            if ($request->has('type') && $request->type != 'All Job Types') {
                $query->where('type', $request->type);
            }

            // Category filter
            if ($request->has('category') && $request->category != 'All Categories') {
                $query->where('category', $request->category);
            }

            // Experience filter
            if ($request->has('experience') && $request->experience != 'All Experience') {
                $query->where('experience', $request->experience);
            }

            // Location filter
            if ($request->has('location') && $request->location) {
                $query->where('location', 'like', "%{$request->location}%");
            }

            // Remote filter
            if ($request->has('remote') && $request->remote === 'true') {
                $query->where('is_remote', true);
            }

            // Pagination
            $page = $request->get('page', 1);
            $limit = $request->get('limit', 10);

            $jobs = $query->orderBy('created_at', 'desc')
                          ->paginate($limit, ['*'], 'page', $page);

            return response()->json([
                'success' => true,
                'jobs' => $jobs->items(),
                'totalPages' => $jobs->lastPage(),
                'currentPage' => $jobs->currentPage(),
                'total' => $jobs->total()
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to get jobs: ' . $e->getMessage()
            ], 500);
        }
    }

    public function show($id)
    {
        try {
            $job = Job::active()->findOrFail($id);
            
            // Increment views
            $job->incrementViews();

            return response()->json([
                'success' => true,
                'job' => $job
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Job not found'
            ], 404);
        }
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'company' => 'required|string|max:255',
            'description' => 'required|string',
            'requirements' => 'required|string',
            'responsibilities' => 'required|string',
            'location' => 'required|string',
            'type' => 'required|in:Full-time,Part-time,Contract,Internship,Remote',
            'category' => 'required|string',
            'experience' => 'required|in:Entry Level,Mid Level,Senior Level',
            'salary_min' => 'required|numeric|min:0',
            'salary_max' => 'required|numeric|min:0',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 400);
        }

        try {
            $job = Job::create([
                'title' => $request->title,
                'company' => $request->company,
                'description' => $request->description,
                'requirements' => $request->requirements,
                'responsibilities' => $request->responsibilities,
                'location' => $request->location,
                'type' => $request->type,
                'category' => $request->category,
                'experience' => $request->experience,
                'salary_min' => $request->salary_min,
                'salary_max' => $request->salary_max,
                'skills' => $request->skills,
                'benefits' => $request->benefits,
                'application_deadline' => $request->application_deadline,
                'is_remote' => $request->is_remote ?? false,
                'employer_id' => $request->user()->id ?? null,
                'is_active' => true,
                'views' => 0
            ]);

            return response()->json([
                'success' => true,
                'job' => $job,
                'message' => 'Job created successfully'
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create job: ' . $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $job = Job::findOrFail($id);

            $job->update($request->all());

            return response()->json([
                'success' => true,
                'job' => $job,
                'message' => 'Job updated successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update job: ' . $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $job = Job::findOrFail($id);
            $job->delete();

            return response()->json([
                'success' => true,
                'message' => 'Job deleted successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete job: ' . $e->getMessage()
            ], 500);
        }
    }
}
