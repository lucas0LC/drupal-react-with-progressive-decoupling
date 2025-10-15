<?php

namespace Drupal\custom_block\Plugin\Block;

use Drupal\Core\Block\BlockBase;

/**
 * Provides a 'Custom Sidebar' Block container for React.
 *
 * @Block(
 *   id = "custom_sidebar_block",
 *   admin_label = @Translation("Custom Sidebar: Related News (React)"),
 *   category = @Translation("Custom"),
 * )
 */
class CustomSidebarBlock extends BlockBase {
  /**
   * {@inheritdoc}
   */
  public function build() {
    return [
      '#markup' => '<div id="react-sidebar-container"></div>',
      '#attached' => [
        'library' => [
          'custom_theme/react-app',
        ],
      ],
    ];
  }
}
