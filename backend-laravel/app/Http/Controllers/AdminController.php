<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Job;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function getUsers()
    {
        try {
            $users = User::select([
                'id', 'name', 'email', 'role', 'resume_filename',
                'experience_level', 'location', 'created_at'
            ])
            ->orderBy('created_at', 'desc')
            ->get();

            return response()->json([
                'success' => true,
                'users' => $users,
                'total' => $users->count()
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Server error: ' . $e->getMessage()
            ], 500);
        }
    }

    public function getJobs()
    {
        try {
            $jobs = Job::orderBy('created_at', 'desc')->get();

            return response()->json([
                'success' => true,
                'jobs' => $jobs,
                'total' => $jobs->count()
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Server error: ' . $e->getMessage()
            ], 500);
        }
    }

    public function getStats()
    {
        try {
            $userCount = User::count();
            $jobCount = Job::count();

            return response()->json([
                'success' => true,
                'stats' => [
                    'users' => $userCount,
                    'jobs' => $jobCount
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Server error: ' . $e->getMessage()
            ], 500);
        }
    }
}
