<?php

namespace Drupal\custom_block\Plugin\Block;

use Drupal\Core\Block\Attribute\Block;
use Drupal\Core\Block\BlockBase;
use Drupal\Core\StringTranslation\TranslatableMarkup;

/**
 * Provides a block to render a React Component.
 *
 * @Block(
 *   id = "spa_block",
 *   admin_label = @Translation("React Component Block"),
 *   category = @Translation("Custom")
 * )
 */

#[Block(
  id: "spa_block",
  admin_label: new TranslatableMarkup("React Component Block"),
  category: new TranslatableMarkup("Custom")
)]

class CustomBlock extends BlockBase {

  /**
   * {@inheritdoc}
   */
  public function build() {
    return [
      '#markup' => '<div id="react-chart-container"></div>',
      '#attached' => [
        'library' => [
          'custom_theme/react-app',
        ],
      ],
    ];
  }
}
