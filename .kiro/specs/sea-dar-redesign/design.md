# Design Document

## Overview

This document outlines the technical design for rebuilding the Sea Dar project show page from scratch. The page will feature a modern, bilingual (Arabic/English) single-page layout with strategic contextual image placement that tells a visual story aligned with the content. The design eliminates the traditional image gallery in favor of embedding images within relevant content sections to create a more immersive and narrative-driven experience.

## Architecture

### Page Structure

The Sea Dar show page will follow a vertical scrolling single-page architecture with the following main sections:

1. **Navigation Bar** - Sticky header with language toggle
2. **Hero Section** - Master plan image with project title overlay
3. **Project Introduction** - Swimming pool image with concept description
4. **Project Overview** - Area breakdown and key features
5. **Lifestyle & Brand** - Lifestyle image showcasing the Sea Dar experience
6. **Amenities Grid** - Comprehensive list of facilities and services
7. **Location Section** - Real estate map showing project positioning
8. **Contact Section** - Contact form and information
9. **Footer** - Links and social media

### Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom styling with CSS Grid and Flexbox
- **JavaScript (ES6+)** - Dynamic language switching and interactions
- **Existing Framework** - Leverages existing `styles.css`, `show.css`, `script.js`, and `show.js`

## Components and Interfaces

### 1. Navigation Component

**Purpose**: Provide consistent navigation and language switching across the page.

**Structure**:

```html
<nav class="navbar" id="navbar">
  <div class="container">
    <div class="nav-wrapper">
      <div class="logo">
        <a href="../index.html">
          <span class="logo-text" data-lang-key="logo_text">رمال</span>
          <span class="logo-subtext" data-lang-key="logo_subtext"
            >للاستثمار والتطوير العقاري</span
          >
        </a>
      </div>
      <button class="menu-toggle" id="menuToggle">...</button>
      <ul class="nav-menu" id="navMenu">
        <!-- Navigation links with data-lang-key attributes -->
        <li class="lang-switcher-item">
          <button id="langSwitcher" class="lang-switcher-btn">
            <i class="fas fa-language"></i>
            <span id="currentLang">EN</span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</nav>
```

**Behavior**:

- Sticky positioning on scroll
- Mobile-responsive hamburger menu
- Language toggle button switches between Arabic (RTL) and English (LTR)

### 2. Hero Section with Master Plan

**Purpose**: Display the master plan image prominently as the first visual element, establishing the project's scale and layout.

**Structure**:

```html
<section id="home" class="hero hero-with-image">
  <div class="hero-image-container">
    <img
      src="../images/sea-dar/sea-dar1.jpeg"
      alt="Sea Dar Master Plan"
      class="hero-background-image"
    />
    <div class="hero-overlay"></div>
  </div>
  <div class="container">
    <div class="hero-content">
      <h1 class="hero-title" data-lang-key="sea_dar_hero_title">
        كمباوند Sea Dar
      </h1>
      <p class="hero-description" data-lang-key="sea_dar_hero_description">
        الأكثر تميّزًا على البحر مباشرة
      </p>
      <div class="hero-caption" data-lang-key="sea_dar_master_plan_caption">
        مخطط المشروع الكامل مع أرقام القطع
      </div>
    </div>
  </div>
</section>
```

**Design Decisions**:

- Full-width hero with image as background
- Dark overlay for text readability
- Caption explaining this is a designed master plan
- Responsive image sizing

### 3. Project Introduction with Swimming Pool Image

**Purpose**: Introduce the project concept with the swimming pool image showing the residential complex.

**Structure**:

```html
<section id="project-intro" class="intro-section">
  <div class="container">
    <div class="intro-content-wrapper">
      <div class="intro-image">
        <div class="image-frame">
          <img
            src="../images/sea-dar/sea-dar2.jpeg"
            alt="Sea Dar Swimming Pool"
          />
          <div class="image-caption" data-lang-key="sea_dar_pool_caption">
            مجمع سي دار السكني - حمام السباحة
          </div>
        </div>
      </div>
      <div class="intro-text">
        <h2 data-lang-key="sea_dar_intro_title">
          قرية سي دار على شاطئ البحر مباشرة
        </h2>
        <p data-lang-key="sea_dar_intro_desc">
          تقع قريه سي دار "قريه رقم 1" على شاطئ البحر مباشره بمدينه دمياط
          الجديده...
        </p>
      </div>
    </div>
  </div>
</section>
```

**Design Decisions**:

- Two-column layout (image left, text right in RTL)
- Image with decorative frame
- Text describes the lifestyle concept
- Responsive: stacks vertically on mobile

### 4. Project Overview Section

**Purpose**: Present key statistics and features of the 40-feddan compound.

**Structure**:

```html
<section id="project-overview" class="overview-section">
  <div class="container">
    <div class="section-header">
      <h2 class="section-title" data-lang-key="sea_dar_overview_title">
        على مساحة ٤٠ فدان
      </h2>
    </div>
    <div class="overview-stats">
      <div class="stat-card">
        <div class="stat-icon"><i class="fas fa-water"></i></div>
        <h3 data-lang-key="sea_dar_stat_1_title">١٩ فدان</h3>
        <p data-lang-key="sea_dar_stat_1_desc">خدمات شاطئية</p>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><i class="fas fa-building"></i></div>
        <h3 data-lang-key="sea_dar_stat_2_title">٢١ فدان</h3>
        <p data-lang-key="sea_dar_stat_2_desc">مبانٍ بنسبة بنائية ٢٢.٥٪</p>
      </div>
    </div>
  </div>
</section>
```

**Design Decisions**:

- Clean, card-based layout for statistics
- Icons for visual interest
- Emphasizes the 40-feddan scale

### 5. Amenities Section

**Purpose**: Showcase all facilities and services in an organized, scannable format.

**Structure**:

```html
<section id="amenities" class="amenities-section">
  <div class="container">
    <div class="section-header">
      <h2 class="section-title" data-lang-key="sea_dar_amenities_title">
        أهم ما يميز المشروع
      </h2>
    </div>
    <div class="amenities-grid">
      <!-- Beach Services -->
      <div class="amenity-category">
        <h3 data-lang-key="sea_dar_beach_services">الخدمات الشاطئية</h3>
        <ul class="amenity-list">
          <li>
            <i class="fas fa-mosque"></i>
            <span data-lang-key="sea_dar_amenity_1">مسجد</span>
          </li>
          <li>
            <i class="fas fa-swimming-pool"></i>
            <span data-lang-key="sea_dar_amenity_2"
              >٣ حمامات سباحة Outdoor</span
            >
          </li>
          <li>
            <i class="fas fa-water"></i>
            <span data-lang-key="sea_dar_amenity_3">٤ بحيرات صناعية</span>
          </li>
        </ul>
      </div>

      <!-- Sports Complex -->
      <div class="amenity-category">
        <h3 data-lang-key="sea_dar_sports_complex">مجمع ملاعب متكامل</h3>
        <ul class="amenity-list">
          <li>
            <i class="fas fa-futbol"></i>
            <span data-lang-key="sea_dar_amenity_4">ملعب كرة قدم</span>
          </li>
          <li>
            <i class="fas fa-table-tennis"></i>
            <span data-lang-key="sea_dar_amenity_5">ملعب بادل</span>
          </li>
          <li>
            <i class="fas fa-tennis-ball"></i>
            <span data-lang-key="sea_dar_amenity_6">ملعبين تنس</span>
          </li>
        </ul>
      </div>

      <!-- Activity Tracks -->
      <div class="amenity-category">
        <h3 data-lang-key="sea_dar_activity_tracks">المسارات والأنشطة</h3>
        <ul class="amenity-list">
          <li>
            <i class="fas fa-running"></i>
            <span data-lang-key="sea_dar_amenity_7">تراك للجري</span>
          </li>
          <li>
            <i class="fas fa-biking"></i>
            <span data-lang-key="sea_dar_amenity_8">تراك للدراجات</span>
          </li>
          <li>
            <i class="fas fa-dumbbell"></i>
            <span data-lang-key="sea_dar_amenity_9">Outdoor Gym</span>
          </li>
          <li>
            <i class="fas fa-skating"></i>
            <span data-lang-key="sea_dar_amenity_10">منطقة Skating</span>
          </li>
          <li>
            <i class="fas fa-child"></i>
            <span data-lang-key="sea_dar_amenity_11">منطقة ألعاب أطفال</span>
          </li>
          <li>
            <i class="fas fa-film"></i>
            <span data-lang-key="sea_dar_amenity_12">سينما شاطئية</span>
          </li>
        </ul>
      </div>

      <!-- Club House -->
      <div class="amenity-category">
        <h3 data-lang-key="sea_dar_club_house">الـ Club House</h3>
        <ul class="amenity-list">
          <li>
            <i class="fas fa-swimming-pool"></i>
            <span data-lang-key="sea_dar_amenity_13"
              >حمام سباحة مغطى ومُدفأ خاص بالسيدات</span
            >
          </li>
          <li>
            <i class="fas fa-spa"></i>
            <span data-lang-key="sea_dar_amenity_14"
              >نادي صحي متكامل (Sauna – Jacuzzi – Spa)</span
            >
          </li>
          <li>
            <i class="fas fa-baby"></i>
            <span data-lang-key="sea_dar_amenity_15">حضانة للأطفال</span>
          </li>
          <li>
            <i class="fas fa-clinic-medical"></i>
            <span data-lang-key="sea_dar_amenity_16">عيادة طبية مجهّزة</span>
          </li>
          <li>
            <i class="fas fa-ambulance"></i>
            <span data-lang-key="sea_dar_amenity_17"
              >سيارة إسعاف متواجدة ٢٤ ساعة</span
            >
          </li>
          <li>
            <i class="fas fa-shield-alt"></i>
            <span data-lang-key="sea_dar_amenity_18"
              >خدمات أمن وحراسة على مدار اليوم</span
            >
          </li>
        </ul>
      </div>

      <!-- Residential -->
      <div class="amenity-category">
        <h3 data-lang-key="sea_dar_residential">الجانب السكني</h3>
        <ul class="amenity-list">
          <li>
            <i class="fas fa-home"></i>
            <span data-lang-key="sea_dar_amenity_19"
              >وحدات سكنية كاملة التشطيب</span
            >
          </li>
          <li>
            <i class="fas fa-ruler-combined"></i>
            <span data-lang-key="sea_dar_amenity_20"
              >مساحات متنوعة تناسب كل الاحتياجات</span
            >
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>
```

**Design Decisions**:

- Grouped by category for easy scanning
- Icons for visual hierarchy
- Grid layout that adapts to screen size
- Comprehensive list covering all mentioned amenities

### 6. Lifestyle & Brand Section

**Purpose**: Create emotional connection with lifestyle image showing person with sunglasses and Sea Dar logo.

**Structure**:

```html
<section id="lifestyle" class="lifestyle-section">
  <div class="lifestyle-container">
    <div class="lifestyle-image-wrapper">
      <img src="../images/sea-dar/sea-dar3.jpeg" alt="Sea Dar Lifestyle" />
    </div>
    <div class="lifestyle-content">
      <h2 class="lifestyle-title" data-lang-key="sea_dar_lifestyle_title">
        تجربة حياة استثنائية
      </h2>
      <p class="lifestyle-description" data-lang-key="sea_dar_lifestyle_desc">
        استمتع بنمط حياة فريد يجمع بين الرفاهية والراحة على شاطئ البحر
      </p>
    </div>
  </div>
</section>
```

**Design Decisions**:

- Full-width section with image as focal point
- Minimal text overlay to let image speak
- Emphasizes brand identity and lifestyle
- Image shows person enjoying the Sea Dar experience

### 7. Location Section with Map

**Purpose**: Show Sea Dar's position in the New Damietta real estate landscape.

**Structure**:

```html
<section id="location" class="location-section">
  <div class="container">
    <div class="section-header">
      <h2 class="section-title" data-lang-key="sea_dar_location_title">
        الموقع
      </h2>
      <p class="section-description" data-lang-key="sea_dar_location_desc">
        موقع استراتيجي في دمياط الجديدة
      </p>
    </div>
    <div class="location-map-wrapper">
      <img
        src="../images/sea-dar/sea-dar4.jpeg"
        alt="Sea Dar Location Map"
        class="location-map"
      />
      <div class="map-caption" data-lang-key="sea_dar_map_caption">
        خريطة المشاريع العقارية في دمياط الجديدة
      </div>
    </div>
  </div>
</section>
```

**Design Decisions**:

- Centered, large map image for clarity
- Caption explaining the map context
- Sufficient size to read project numbers
- Clean presentation without distractions

### 8. Contact Section

**Purpose**: Provide contact form and information for inquiries.

**Structure**: Reuses existing contact section structure from other show pages with:

- Contact form
- Contact information cards (address, phone, email)
- Social media links
- Google Maps embed

### 9. Footer

**Purpose**: Provide additional navigation and copyright information.

**Structure**: Reuses existing footer structure from other show pages.

## Data Models

### Translation Keys Structure

All text content will be stored in the `projectSpecificTranslations["sea-dar"]` object within `show.js`:

```javascript
projectSpecificTranslations["sea-dar"] = {
  ar: {
    // Hero Section
    sea_dar_hero_title: "كمباوند Sea Dar",
    sea_dar_hero_description: "الأكثر تميّزًا على البحر مباشرة 🌊",
    sea_dar_master_plan_caption:
      "مخطط المشروع الكامل مع أرقام القطع - تصميم معماري",

    // Introduction Section
    sea_dar_intro_title: "قرية سي دار على شاطئ البحر مباشرة",
    sea_dar_intro_desc:
      "تقع قريه سي دار 'قريه رقم 1' على شاطئ البحر مباشره بمدينه دمياط الجديده. فكره المشروع: مجتمع مثالي يتمتع باعلي درجات الرفاهيه ومساحه معيشيه مصممه بعنايه توفر الراحه لك ولعائلتك مزوده بكافه الخدمات الغير مسبوقه لضمان افضل تجربه حياتيه",
    sea_dar_pool_caption: "مجمع سي دار السكني - حمام السباحة والفلل",

    // Overview Section
    sea_dar_overview_title: "على مساحة ٤٠ فدان",
    sea_dar_stat_1_title: "١٩ فدان",
    sea_dar_stat_1_desc: "خدمات شاطئية",
    sea_dar_stat_2_title: "٢١ فدان",
    sea_dar_stat_2_desc: "مبانٍ بنسبة بنائية ٢٢.٥٪",

    // Amenities Section
    sea_dar_amenities_title: "أهم ما يميز المشروع خدماته الفريدة",
    sea_dar_beach_services: "الخدمات الشاطئية",
    sea_dar_sports_complex: "مجمع ملاعب متكامل",
    sea_dar_activity_tracks: "المسارات والأنشطة",
    sea_dar_club_house: "الـ Club House",
    sea_dar_residential: "الجانب السكني",

    // Individual amenities (sea_dar_amenity_1 through sea_dar_amenity_20)

    // Lifestyle Section
    sea_dar_lifestyle_title: "تجربة حياة استثنائية",
    sea_dar_lifestyle_desc:
      "استمتع بنمط حياة فريد يجمع بين الرفاهية والراحة على شاطئ البحر",

    // Location Section
    sea_dar_location_title: "الموقع",
    sea_dar_location_desc: "موقع استراتيجي في دمياط الجديدة",
    sea_dar_map_caption: "خريطة المشاريع العقارية في دمياط الجديدة",
  },
  en: {
    // English translations for all keys
  },
};
```

### Image Assets

| Image File      | Purpose       | Section         | Description                                                       |
| --------------- | ------------- | --------------- | ----------------------------------------------------------------- |
| `sea-dar1.jpeg` | Master Plan   | Hero            | Designed master plan showing complete project with plot numbers   |
| `sea-dar2.jpeg` | Swimming Pool | Introduction    | Pool with villas in background, "مجمع سي دار السكني" text visible |
| `sea-dar3.jpeg` | Lifestyle     | Brand/Lifestyle | Person with sunglasses, Sea Dar logo on right                     |
| `sea-dar4.jpeg` | Location Map  | Location        | Real estate map showing project locations with numbers            |

## Error Handling

### Missing Translations

- Fallback to Arabic if English translation is missing
- Console warning for missing translation keys in development

### Missing Images

- Use CSS background color as fallback
- Alt text provides context if image fails to load
- Lazy loading for performance

### Language Switching

- Preserve scroll position when switching languages
- Update all `data-lang-key` elements
- Update HTML `lang` and `dir` attributes
- Store preference in `localStorage`

## Testing Strategy

### Functional Testing

1. **Language Switching**

   - Verify all text updates when switching between Arabic and English
   - Confirm RTL/LTR direction changes correctly
   - Check that language preference persists across page reloads

2. **Navigation**

   - Test sticky navbar behavior on scroll
   - Verify mobile menu toggle functionality
   - Confirm smooth scrolling to sections

3. **Image Loading**

   - Verify all four images load correctly
   - Test responsive image sizing
   - Confirm alt text is present

4. **Contact Form**
   - Test form submission
   - Verify validation messages
   - Confirm success/error feedback

### Responsive Testing

- **Desktop** (1920px+): Full layout with all features
- **Tablet** (768px - 1024px): Adjusted grid layouts, maintained readability
- **Mobile** (320px - 767px): Single column layout, stacked sections

### Browser Compatibility

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

### Performance Testing

- Page load time < 3 seconds on 3G connection
- Images optimized and properly sized
- Lazy loading for below-the-fold images
- Minimal JavaScript execution time

### Accessibility Testing

- Semantic HTML structure
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text for all images
- Keyboard navigation support
- ARIA labels where appropriate
- Color contrast ratios meet WCAG AA standards

## Design Rationale

### Why No Gallery Section?

The traditional gallery section has been eliminated because:

1. **Limited Images**: Only 4 images available for Sea Dar
2. **Contextual Storytelling**: Images placed within relevant content create a more narrative-driven experience
3. **Better User Flow**: Users encounter images as they read about related features
4. **Reduced Redundancy**: Avoids showing the same images twice (once in context, once in gallery)

### Image Placement Strategy

Each image is strategically placed to support the content:

1. **Master Plan (Hero)**: Establishes scale and layout immediately
2. **Swimming Pool (Introduction)**: Visualizes the residential concept and lifestyle
3. **Lifestyle Image (Brand Section)**: Creates emotional connection and brand identity
4. **Location Map (Location Section)**: Provides geographic context and positioning

### Responsive Design Approach

- **Mobile-First**: Base styles for mobile, enhanced for larger screens
- **Flexible Grids**: CSS Grid and Flexbox for adaptive layouts
- **Fluid Typography**: Responsive font sizes using clamp() or media queries
- **Touch-Friendly**: Adequate tap target sizes (minimum 44x44px)

### Performance Optimizations

- **Lazy Loading**: Images below fold load on scroll
- **Optimized Images**: Properly sized and compressed
- **Minimal Dependencies**: Leverages existing CSS/JS framework
- **Efficient Selectors**: Avoids overly complex CSS selectors

## Implementation Notes

### File Structure

```
project-details/
├── sea-dar-new.html          # Main HTML file
├── assets/
│   ├── show.css              # Existing show page styles
│   └── show.js               # Existing show page JavaScript
├── ../styles.css             # Base styles
├── ../script.js              # Base JavaScript
└── ../images/sea-dar/
    ├── sea-dar1.jpeg         # Master plan
    ├── sea-dar2.jpeg         # Swimming pool
    ├── sea-dar3.jpeg         # Lifestyle
    └── sea-dar4.jpeg         # Location map
```

### CSS Methodology

- **BEM Naming**: Block\_\_Element--Modifier for clarity
- **CSS Custom Properties**: For theme colors and spacing
- **Mobile-First Media Queries**: Base styles for mobile, enhanced for desktop
- **Utility Classes**: Reusable classes for common patterns

### JavaScript Patterns

- **Event Delegation**: For dynamic elements
- **Debouncing**: For scroll and resize events
- **Module Pattern**: Encapsulated functionality
- **Progressive Enhancement**: Core functionality works without JavaScript

### Accessibility Considerations

- **Semantic HTML**: Proper use of `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- **ARIA Landmarks**: For screen reader navigation
- **Focus Management**: Visible focus indicators
- **Alt Text**: Descriptive alt text for all images
- **Color Contrast**: Minimum 4.5:1 for normal text, 3:1 for large text

## Future Enhancements

### Phase 2 Considerations

- **Virtual Tour**: 360° panoramic views of the compound
- **Interactive Map**: Clickable master plan with unit details
- **Video Integration**: Promotional video or drone footage
- **Unit Availability**: Real-time availability checker
- **Booking System**: Online reservation or inquiry system
- **Testimonials**: Customer reviews and success stories
- **Comparison Tool**: Compare Sea Dar with other projects

### Scalability

- **Template System**: Create reusable template for other projects
- **CMS Integration**: Connect to content management system
- **Multi-language Support**: Add more languages beyond Arabic/English
- **Analytics Integration**: Track user behavior and conversions
