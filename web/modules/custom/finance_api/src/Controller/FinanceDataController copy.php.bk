<?php

namespace Drupal\finance_api\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\JsonResponse;
use Drupal\Core\Cache\CacheBackendInterface;
use GuzzleHttp\ClientInterface;
use Symfony\Component\DependencyInjection\ContainerInterface;
use GuzzleHttp\Exception\RequestException;
use Drupal\Core\Entity\EntityTypeManagerInterface;
use Symfony\Component\HttpFoundation\Request;

/**
 * Controller for the Finance API.
 */
class FinanceDataController extends ControllerBase {

  protected $cache;
  protected $httpClient;
  protected $entityTypeManager;

  public function __construct(CacheBackendInterface $cache, ClientInterface $http_client, EntityTypeManagerInterface $entity_type_manager) {
    $this->cache = $cache;
    $this->httpClient = $http_client;
    $this->entityTypeManager = $entity_type_manager;
  }

  public static function create(ContainerInterface $container) {
    return new static(
      $container->get('cache.default'),
      $container->get('http_client'),
      $container->get('entity_type.manager')
    );
  }

  /**
   * Returns finance data for a given ticker.
   */
  public function getFinanceData(Request $request, $ticker) {
    $range = $request->query->get('range', '1mo'); // Default to 1 month
    $interval = $request->query->get('interval', '1d'); // Default to 1 day

    $cid = sprintf('finance_api:%s:%s:%s', $ticker, $range, $interval);

    if ($cache = $this->cache->get($cid)) {
      $data = $cache->data;
    } else {
      try {
        $brapi_url = sprintf('https://brapi.dev/api/quote/%s?range=%s&interval=%s',
          strtoupper($ticker),
          $range,
          $interval
        );

        $response = $this->httpClient->get($brapi_url);
        $body = $response->getBody()->getContents();
        $result = json_decode($body);
        $apiData = $result->results[0] ?? null;

        if (!$apiData || !isset($apiData->historicalDataPrice)) {
          return new JsonResponse(['error' => 'Ticker not found or historical data unavailable for this range/interval.'], 404);
        }

        $related_content = $this->findRelatedContent($ticker);

        $data = (array)$apiData;
        $data['related_drupal_content'] = $related_content;

        $this->cache->set($cid, $data, time() + 900); // Cache for 15 minutes.

      } catch (RequestException $e) {
        return new JsonResponse(['error' => 'Could not fetch data from external API.'], 500);
      }
    }

    return new JsonResponse($data);
  }

  /**
   * Finds content related to a ticker via taxonomy term.
   */
  private function findRelatedContent($ticker) {
    $terms = $this->entityTypeManager->getStorage('taxonomy_term')->loadByProperties([
        'name' => strtoupper($ticker),
    ]);

    if (empty($terms)) {
        return [];
    }

    $term = reset($terms);
    $tid = $term->id();

    $nids = $this->entityTypeManager->getStorage('node')->getQuery()
      ->condition('status', 1)
      ->condition('field_empresa_s_relacionada_s', $tid)
      ->accessCheck(TRUE)
      ->sort('created', 'DESC')
      ->range(0, 5)
      ->execute();

    if (empty($nids)) {
      return [];
    }

    $nodes = $this->entityTypeManager->getStorage('node')->loadMultiple($nids);
    $related_links = [];
    foreach ($nodes as $node) {
      $related_links[] = [
        'title' => $node->getTitle(),
        'url' => $node->toUrl('canonical', ['absolute' => true])->toString(),
      ];
    }

    return $related_links;
  }
}