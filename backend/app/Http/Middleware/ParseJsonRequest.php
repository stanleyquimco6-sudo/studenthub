<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ParseJsonRequest
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->isMethod('post') || $request->isMethod('put') || $request->isMethod('patch')) {
            $contentType = $request->header('Content-Type');
            if (strpos($contentType, 'application/json') !== false) {
                $content = $request->getContent();
                \Log::info('Middleware parsing JSON. Content-Type: ' . $contentType . ', Raw content: ' . $content);
                
                if (!empty($content)) {
                    $input = json_decode($content, true);
                    \Log::info('Decoded JSON: ' . json_encode($input));
                    
                    if (is_array($input)) {
                        $request->replace($input);
                        \Log::info('After replace: ' . json_encode($request->all()));
                    }
                }
            }
        }

        return $next($request);
    }
}
