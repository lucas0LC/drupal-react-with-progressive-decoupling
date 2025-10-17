# Drupal React with Progressive Decoupling

Este projeto é um exemplo de como usar o Drupal com React em uma abordagem de desacoplamento progressivo.

## Pré-requisitos

Antes de começar, certifique-se de ter as seguintes ferramentas instaladas em seu computador:

*   [DDEV](https://ddev.readthedocs.io/en/stable/)
*   [Docker](https://docs.docker.com/get-docker/)
*   [Node.js](https://nodejs.org/en/)

## Passo a passo para iniciar o projeto

1.  **Clone o repositório:**

    ```bash
    git clone "https://github.com/lucas0LC/drupal-react-with-progressive-decoupling.git"
    ```

2.  **Inicie o ambiente DDEV:**

    ```bash
    ddev start
    ```

3.  **Instale as dependências do Composer:**

    ```bash
    ddev composer install
    ```

4.  **Importe o banco de dados:**

    ```bash
    ddev import-db --file=db/db2.sql.gz
    ```

5.  **Acesse o diretório do tema customizado:**

    ```bash
    cd web/themes/custom/custom_theme
    ```

6.  **Instale as dependências do Node.js:**

    ```bash
    npm install
    ```

7.  **Compile os assets do front-end:**

    ```bash
    npm run build
    ```

8.  **Acesse o site:**

    Abra seu navegador e acesse [https://drupal-webcomponent.ddev.site/](https://drupal-webcomponent.ddev.site/)
