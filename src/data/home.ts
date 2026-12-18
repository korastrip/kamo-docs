export const featureGroups = [
  {
    title: 'HTTP',
    items: [
      { name: 'Routing', text: 'Params, constraints, named routes, groups and resources.', href: '/docs/routing' },
      { name: 'Middleware', text: 'Global, named or per route. Blocks or classes.', href: '/docs/middleware' },
      { name: 'Controllers', text: 'Plain classes resolved by name, one instance per request.', href: '/docs/controllers' },
      { name: 'JSON & plists', text: 'Return a dictionary or a model. Kamo negotiates the format.', href: '/docs/responses' },
    ],
  },
  {
    title: 'Views',
    items: [
      { name: 'Templates', text: 'Edge-style .kamo files with layouts, components and slots.', href: '/docs/views' },
      { name: 'KamoHTML', text: 'Write markup as Objective-C functions and blocks.', href: '/docs/kamo-html' },
      { name: 'Tailwind CSS', text: 'Class merging, variants and a production build path.', href: '/docs/tailwind' },
      { name: 'Static files', text: 'ETags, ranges and caching for everything in public/.', href: '/docs/middleware#static-files' },
    ],
  },
  {
    title: 'Data',
    items: [
      { name: 'Models', text: 'Properties map to columns. Hooks, hidden fields, JSON.', href: '/docs/models' },
      { name: 'Query builder', text: 'Fluent, bound and paginated, on SQLite in WAL mode.', href: '/docs/query-builder' },
      { name: 'Migrations', text: 'A schema builder with batches and rollbacks.', href: '/docs/migrations' },
      { name: 'Relationships', text: 'hasMany, belongsTo and eager loading with preload.', href: '/docs/relationships' },
    ],
  },
  {
    title: 'Users',
    items: [
      { name: 'Authentication', text: 'Session login, guards and bearer access tokens.', href: '/docs/authentication' },
      { name: 'Validation', text: 'Chainable schemas with 422 JSON or redirect-back errors.', href: '/docs/validation' },
      { name: 'Sessions', text: 'Cookie, memory or file drivers, flash messages, old input.', href: '/docs/sessions' },
      { name: 'Security', text: 'CSRF, security headers, PBKDF2 hashing, AES-GCM.', href: '/docs/csrf' },
    ],
  },
];

export const showcases = [
  {
    title: 'Expressive routing.',
    text: 'Map URLs to blocks or controller actions. Name them, group them behind middleware, and generate the seven resource routes in one line.',
    link: { label: 'Routing docs', href: '/docs/routing' },
    file: 'start/routes.m',
    lang: 'objc',
    code: `void KamoRegisterRoutes(KamoRouter *router) {
    [[router get:@"/" action:@"HomeController#index"] as:@"home"];
    [router resource:@"posts" controller:@"PostsController"];

    [[router group:^{
        [router get:@"/dashboard" action:@"DashboardController#index"];
    }] middleware:@[@"auth"]];

    [[router get:@"/users/:id" handler:^id(KamoContext *ctx) {
        return [User findOrFail:[ctx param:@"id"]];
    }] where:@"id" matches:@"[0-9]+"];
}`,
  },
  {
    title: 'Controllers that return values.',
    text: 'An action returns what the client should get: a view, a model, a dictionary, a string. Validation failures turn into a 422 or a redirect back with errors.',
    link: { label: 'Controllers', href: '/docs/controllers' },
    file: 'app/Controllers/PostsController.m',
    lang: 'objc',
    code: `@implementation PostsController

- (id)index:(KamoContext *)ctx {
    NSArray *posts = [[[Post query] orderBy:@"created_at" direction:@"desc"] all];
    return [ctx view:@"posts/index" with:@{@"posts": posts}];
}

- (id)store:(KamoContext *)ctx {
    NSDictionary *data = [ctx validate:PostValidator.schema];
    Post *post = [Post create:data error:NULL];
    [ctx redirectToRoute:@"posts.show" params:@{@"id": post.id}];
    return nil;
}

@end`,
  },
  {
    title: 'Models as plain classes.',
    text: 'Declare properties, get columns. Query with a fluent builder, paginate, and send models straight back as JSON or property lists.',
    link: { label: 'Models', href: '/docs/models' },
    file: 'app/Models/Post.h',
    lang: 'objc',
    code: `@interface Post : KamoModel
@property (nonatomic, strong, nullable) NSNumber *id;
@property (nonatomic, copy, nullable) NSString *title;
@property (nonatomic) BOOL published;
@property (nonatomic, strong, nullable) NSNumber *userId;
@property (nonatomic, strong, nullable) NSDate *createdAt;
@end

KamoPaginator *page = [[[[Post query] where:@"published" equals:@YES]
                        orderBy:@"created_at" direction:@"desc"]
                       paginate:1 perPage:20];`,
  },
];

export const htmlShowcase = {
  file: 'app/Views/PostCard.m',
  code: `KamoNode *PostCard(Post *post, NSString *classes) {
    return Article(TwMerge(@"rounded-xl bg-white p-6 shadow-sm", classes), ^{
        H2(@"text-xl font-semibold", post.title);
        P(Tw(@"mt-2 text-gray-600", post.isDraft ? @"italic" : nil), post.excerpt);
        A([ButtonStyle() classes:@{@"intent": @"ghost"}],
          @{@"href": post.url}, @"Read");
    });
}`,
};

export const templateShowcase = {
  file: 'resources/views/posts/show.kamo',
  code: `@layout('layouts/main')

@section('content')
  <h1>{{ post.title }}</h1>
  @each(comment in post.comments)
    <p>{{ comment.body }}</p>
  @else
    <p>No comments yet.</p>
  @end

  <form method="POST" action="{{ route('comments.store', { id: post.id }) }}">
    {{ csrfField }}
    <input name="body" value="{{ old('body') }}">
  </form>
@end`,
};

// French copy for the homepage, keyed by the English text above. Code samples stay in English.
const fr: Record<string, string> = {
  Views: 'Vues',
  Data: 'Données',
  Users: 'Utilisateurs',
  Routing: 'Routage',
  Controllers: 'Contrôleurs',
  'JSON & plists': 'JSON et plists',
  'Static files': 'Fichiers statiques',
  Models: 'Modèles',
  Relationships: 'Relations',
  Authentication: 'Authentification',
  Security: 'Sécurité',
  'Params, constraints, named routes, groups and resources.': 'Paramètres, contraintes, routes nommées, groupes et ressources.',
  'Global, named or per route. Blocks or classes.': 'Globaux, nommés ou par route. En blocks ou en classes.',
  'Plain classes resolved by name, one instance per request.': 'Des classes simples résolues par leur nom, une instance par requête.',
  'Return a dictionary or a model. Kamo negotiates the format.': 'Renvoyez un dictionnaire ou un modèle, Kamo négocie le format.',
  'Edge-style .kamo files with layouts, components and slots.': 'Des fichiers .kamo façon Edge, avec layouts, composants et slots.',
  'Write markup as Objective-C functions and blocks.': 'Écrivez le HTML avec des fonctions et des blocks Objective-C.',
  'Class merging, variants and a production build path.': 'Fusion de classes, variantes et build de production.',
  'ETags, ranges and caching for everything in public/.': 'ETags, ranges et cache pour tout ce qui est dans public/.',
  'Properties map to columns. Hooks, hidden fields, JSON.': 'Les propriétés deviennent des colonnes. Hooks, champs masqués, JSON.',
  'Fluent, bound and paginated, on SQLite in WAL mode.': 'Fluide, paramétré et paginé, sur SQLite en mode WAL.',
  'A schema builder with batches and rollbacks.': 'Un schema builder avec lots et rollbacks.',
  'hasMany, belongsTo and eager loading with preload.': 'hasMany, belongsTo et chargement anticipé avec preload.',
  'Session login, guards and bearer access tokens.': 'Connexion par session, guards et jetons d’accès bearer.',
  'Chainable schemas with 422 JSON or redirect-back errors.': 'Des schémas chaînables : erreurs en JSON 422 ou retour au formulaire.',
  'Cookie, memory or file drivers, flash messages, old input.': 'Drivers cookie, mémoire ou fichier, messages flash, anciennes saisies.',
  'CSRF, security headers, PBKDF2 hashing, AES-GCM.': 'CSRF, en-têtes de sécurité, hachage PBKDF2, AES-GCM.',
  'Expressive routing.': 'Un routage expressif.',
  'Map URLs to blocks or controller actions. Name them, group them behind middleware, and generate the seven resource routes in one line.':
    'Associez des URL à des blocks ou à des actions de contrôleur. Nommez-les, regroupez-les derrière des middlewares et générez les sept routes d’une ressource en une ligne.',
  'Routing docs': 'Doc du routage',
  'Controllers that return values.': 'Des contrôleurs qui renvoient des valeurs.',
  'An action returns what the client should get: a view, a model, a dictionary, a string. Validation failures turn into a 422 or a redirect back with errors.':
    'Une action renvoie ce que le client doit recevoir : une vue, un modèle, un dictionnaire, une chaîne. Une validation qui échoue devient une 422 ou un retour au formulaire avec les erreurs.',
  'Models as plain classes.': 'Des modèles en classes simples.',
  'Declare properties, get columns. Query with a fluent builder, paginate, and send models straight back as JSON or property lists.':
    'Déclarez des propriétés, obtenez des colonnes. Interrogez avec un builder fluide, paginez, et renvoyez les modèles directement en JSON ou en property lists.',
};

export function tr(lang: 'en' | 'fr', text: string): string {
  return lang === 'fr' ? (fr[text] ?? text) : text;
}
