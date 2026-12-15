<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Validation\Rule;

class StoreStudySessionRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'subject' => 'required|string|min:1|max:255',
            'duration_minutes' => 'required|integer|min:1|max:480',
            'study_plan_id' => 'nullable|integer|exists:study_plans,id',
            'notes' => 'nullable|string|max:1000',
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'subject.required' => 'The subject field is required.',
            'subject.string' => 'The subject must be a string.',
            'subject.min' => 'The subject must be at least 1 character.',
            'subject.max' => 'The subject cannot exceed 255 characters.',
            'duration_minutes.required' => 'The duration is required.',
            'duration_minutes.integer' => 'The duration must be a whole number.',
            'duration_minutes.min' => 'The duration must be at least 1 minute.',
            'duration_minutes.max' => 'The duration cannot exceed 480 minutes (8 hours).',
            'study_plan_id.integer' => 'The study plan ID must be a number.',
            'study_plan_id.exists' => 'The selected study plan does not exist or does not belong to you.',
            'notes.string' => 'The notes must be a string.',
            'notes.max' => 'The notes cannot exceed 1000 characters.',
        ];
    }

    /**
     * Configure the validator instance.
     */
    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            // Check if study_plan_id belongs to the authenticated user
            if ($this->study_plan_id) {
                $user = $this->user();
                $studyPlanExists = \App\Models\StudyPlan::where('id', $this->study_plan_id)
                    ->where('user_id', $user->id)
                    ->exists();

                if (!$studyPlanExists) {
                    $validator->errors()->add('study_plan_id', 'The study plan does not belong to you.');
                }
            }
        });
    }

    /**
     * Handle a failed validation attempt.
     */
    protected function failedValidation(Validator $validator)
    {
        $response = response()->json([
            'success' => false,
            'message' => 'Validation failed.',
            'errors' => $validator->errors(),
        ], 422);

        throw new \Illuminate\Validation\ValidationException($validator, $response);
    }
}