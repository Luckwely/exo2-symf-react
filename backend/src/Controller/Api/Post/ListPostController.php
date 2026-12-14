<?php

namespace App\Controller\Api\Post;

use App\Services\PostService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

final class ListPostController extends AbstractController
{
    #[Route('/api/posts', name: 'post.index', methods:['GET'])]
    public function __invoke(Request $request, PostService $postService): JsonResponse
    {
        $search = $request->query->get('search');
        $sort = $request->query->get('sort');
        $posts = $postService->findLatestWithFilter($search, $sort);

        return $this->json([
            'message' => 'List posts',
            "posts" => $posts
        ]);
    }
}
