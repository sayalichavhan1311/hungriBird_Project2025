<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Job;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApplicationController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'job_id' => 'required|exists:jobs,id',
            'cover_letter' => 'nullable|string',
            'resume_filename' => 'nullable|string'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 400);
        }

        try {
            $user = $request->user();
            
            // Check if already applied
            $existingApplication = Application::where('job_id', $request->job_id)
                                             ->where('user_id', $user->id)
                                             ->first();

            if ($existingApplication) {
                return response()->json([
                    'success' => false,
                    'message' => 'Already applied to this job'
                ], 400);
            }

            $application = Application::create([
                'job_id' => $request->job_id,
                'user_id' => $user->id,
                'resume_filename' => $request->resume_filename ?? $user->resume_filename,
                'cover_letter' => $request->cover_letter,
                'status' => 'Pending',
                'match_score' => null
            ]);

            return response()->json([
                'success' => true,
                'application' => $application,
                'message' => 'Application submitted successfully'
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to submit application: ' . $e->getMessage()
            ], 500);
        }
    }

    public function myApplications(Request $request)
    {
        try {
            $user = $request->user();
            
            $applications = Application::with('job')
                                      ->where('user_id', $user->id)
                                      ->orderBy('created_at', 'desc')
                                      ->get();

            return response()->json([
                'success' => true,
                'applications' => $applications
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to get applications: ' . $e->getMessage()
            ], 500);
        }
    }

    public function updateStatus(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:Pending,Reviewed,Rejected,Shortlisted,Hired'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 400);
        }

        try {
            $application = Application::findOrFail($id);
            $application->update(['status' => $request->status]);

            return response()->json([
                'success' => true,
                'application' => $application,
                'message' => 'Application status updated'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update status: ' . $e->getMessage()
            ], 500);
        }
    }
}
