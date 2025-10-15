import { JourneyItem } from './types';

export const regions: JourneyItem[] = [
    { id: 'r1', name: "Paris Region", image: "/images/regions/Paris.jpg", description: "Experience the heart of France, from the iconic landmarks of Paris and the opulence of Versailles to the charming artistic heritage of Montmartre." },
    { id: 'r2', name: "French Riviera & Provence", image: "/images/regions/French-Riviera.jpg", description: "Immerse yourself in vibrant lavender fields, experience the timeless glamour of the French Riviera, and wander through ancient Roman ruins." },
    { id: 'r3', name: "Loire Valley", image: "/images/regions/Loire.jpg", description: "Enter a fairytale world of magnificent châteaux, lush vineyards, and historic towns along the picturesque Loire River." },
    { id: 'r4', name: "Bordeaux Region", image: "/images/regions/Bordeaux.jpg", description: "Explore the world's most famous wine region, from prestigious châteaux tours to the vibrant city of Bordeaux and the stunning Atlantic coast." },
    { id: 'r5', name: "Burgundy", image: "/images/regions/Burgundy.webp", description: "Indulge your senses on a journey through world-renowned vineyards, historic ducal palaces, and scenic canal cruises." },
    { id: 'r6', name: "Alsace", image: "/images/regions/Alsace.webp", description: "Discover a unique blend of French and German cultures in its charming, colorful villages, rolling vineyards, and the historic city of Strasbourg." },
    { id: 'r7', name: "Champagne", image: "/images/regions/Champagne.jpg", description: "Celebrate life in the prestigious Champagne houses of Reims and Épernay, exploring miles of underground cellars and tasting the world's finest bubbles." },
    { id: 'r8', name: "Normandy & Brittany", image: "/images/regions/Normandy.jpg", description: "Explore a land of poignant history on D-Day beaches, gaze at Mont-Saint-Michel, and discover the rugged, mystical coastlines of Brittany." },
    { id: 'r9', name: "Rhône Valley & Lyon", image: "/images/regions/Rhone.jpg", description: "Journey from the gastronomic capital of Lyon down the scenic Rhône river, exploring ancient Roman ruins and terraced vineyards." },
    { id: 'r10', name: "Dordogne", image: "/images/regions/Dordogne.jpg", description: "Step back in time exploring medieval castles, prehistoric cave paintings, and picturesque villages nestled along the Dordogne River." },
    { id: 'r11', name: "Corsica", image: "/images/regions/Corsica.webp", description: "Discover the 'Island of Beauty,' where dramatic mountain landscapes plunge into turquoise seas, offering rugged trails and a fiercely independent spirit." },
    { id: 'r12', name: "French Alps", image: "/images/regions/French-Alps.jpg", description: "Witness the majestic peaks of Mont Blanc, indulge in world-class skiing, and relax in luxurious alpine resorts like Chamonix and Courchevel." },
];

export const thematics: JourneyItem[] = [
    { id: 't1', name: "Gastronomy", image: "/images/regions/Gastronomy.jpg", description: "Embark on a culinary pilgrimage featuring Michelin-starred dining, private cooking classes, and tours of bustling artisanal markets." },
    { id: 't2', name: "Wine and Champagne", image: "/images/regions/Wine-and-Champagne.JPG", description: "Journey into the heart of viticulture with private tours of Grand Cru estates and tastings hosted by master sommeliers." },
    { id: 't3', name: "Romantic Escapes", image: "/images/regions/Romantic-Escapes.jpg", description: "Create unforgettable memories with a hot-air balloon ride over fairytale castles or a private yacht charter on the Riviera." },
    { id: 't4', name: "Wellness", image: "/images/regions/Wellness.jpg", description: "Rejuvenate your body and soul with invigorating thalassotherapy spas, personalized detox programs, and the healing power of natural hot springs." },
    { id: 't5', name: "Alpine Adventures", image: "/images/regions/Alpine-Adventures.avif", description: "Conquer untouched powder with heli-skiing in winter or hike to pristine glacial lakes in summer, all from a luxury alpine retreat." },
    { id: 't6', name: "Art and Culture", image: "/images/regions/Art-and-Culture.webp", description: "Follow in the footsteps of masters like Van Gogh and Monet, with private museum tours and exclusive access to artist studios." },
    { id: 't7', name: "Historic Footsteps", image: "/images/regions/Historic-Footsteps.jpg", description: "Journey through time from Roman amphitheaters to the battlefields of Normandy, guided by expert historians." },
    { id: 't8', name: "Quiet Sanctuaries", image: "/images/regions/Quiet-Sanctuaries.jpg", description: "Find true tranquility in a silent retreat, practice yoga in endless lavender fields, and reconnect with nature in ancient woodlands." },
    { id: 't9', name: "Shopping", image: "/images/regions/Shopping.jpg", description: "Indulge in retail therapy with a personal shopper on Paris's most exclusive avenues and discover hidden artisan boutiques." },
    { id: 't10', name: "Adrenaline", image: "/images/regions/Adrenaline.jpg", description: "Seek thrills from canyoning in the Gorges du Verdon and paragliding over the Alps to surfing the waves of Biarritz." },
    { id: 't11', name: "Yachting", image: "/images/regions/Yachting.jpg", description: "Charter a private yacht to explore the hidden coves of Corsica or to experience the glamour of St. Tropez from the sea." },
    { id: 't12', name: "Craftsmanship", image: "/images/regions/craftsmanship.jpg", description: "Go behind the scenes at legendary workshops, from Limoges porcelain and Baccarat crystal to the perfumeries of Grasse." }
];

export const allItems = [...regions, ...thematics];
