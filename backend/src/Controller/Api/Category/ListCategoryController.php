<?php

namespace App\Controller\Api\Category;

use App\Services\CategoryService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Knp\Component\Pager\PaginatorInterface;
final class ListCategoryController extends AbstractController
{
    #[Route('/api/categories', name: 'categories.index', methods:['GET'])]
    public function __invoke(Request $request, CategoryService $categoryService, PaginatorInterface $paginator,): JsonResponse
    {
        $search = (string) $request->query->get('search');
        $sort = (string) $request->query->get('sort');

        $query = $categoryService->findLatest($search, $sort);

        $pagination = $paginator->paginate(
            $query,
            $request->query->getInt('page', 1),
            4
        );

        return $this->json([
            'message' => 'Liste des categories',
            'categories' => $pagination,
        ]);
    }
}
