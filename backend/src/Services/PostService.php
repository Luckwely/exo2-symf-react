<?php

namespace App\Services;

use App\Repository\CategoryRepository;
use App\Repository\PostRepository;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

final class PostService
{
    public function __construct(
        private PostRepository $postRepo
    ) {}

    public function findLatestWithFilter(?string $search = null, ?string $sort = "DESC")
    {
        $posts = $this->postRepo->FindPostWithFilter($search, $sort);

        if (!$posts) {
            throw new NotFoundHttpException("Post not found");
        }

        $data = [];

        foreach ($posts as $post) {
            $category = null;

            if ($post->getCategory()) {
                $category = [
                    "id" => $post->getCategory()->getId(),
                    "title" => $post->getCategory()->getTitle(),
                    "description" => $post->getCategory()->getDescription(),
                    "createdAt" => $post->getCategory()->getCreatedAt()->format("Y-m-d h:i:s")
                ];
            }

            $data[] = [
                "id" => $post->getId(),
                "title" => $post->getTitle(),
                "description" => $post->getDescription(),
                "createdAt" => $post->getCreatedAt()->format("Y-m-d h:i:s"),
                "category" => $category,
            ];
        }

        return $data;
    }
}
