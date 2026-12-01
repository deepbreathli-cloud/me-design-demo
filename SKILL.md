---
name: middle-east-web-design
description: "Summary and guidelines for Middle Eastern internet web design styles. Use for: designing websites for the Middle East market, implementing RTL (Right-to-Left) layouts, selecting Arabic typography, and applying culturally appropriate color palettes and imagery."
---

# Middle East Web Design Style Guide

This skill provides comprehensive guidelines for designing and developing web experiences tailored to the Middle Eastern market. It covers layout, typography, color theory, and cultural nuances essential for creating authentic and effective digital products in the region.

## Core Principles

Designing for the Middle East requires more than just translating text; it involves a fundamental shift in layout and cultural perspective.

### 1. Right-to-Left (RTL) Layout

The most critical aspect of Middle Eastern web design is the transition from Left-to-Right (LTR) to Right-to-Left (RTL) orientation [1]. This affects the placement of elements, the flow of content, and the overall visual hierarchy.

| Element               | Action                                                                 |
| :-------------------- | :--------------------------------------------------------------------- |
| **Navigation**        | Mirror the navigation bar; the logo should typically be on the right.  |
| **Visual Hierarchy**  | Users read from the top-right corner; place key information there.    |
| **Directional Icons** | Flip icons that indicate direction (e.g., arrows, progress bars).      |
| **Static Icons**      | Keep non-directional icons (e.g., search, home, camera) as they are.   |

### 2. Typography and Readability

Arabic script has unique characteristics that require specific adjustments for digital screens [2]. The choice of font and its rendering are crucial for readability and aesthetic appeal.

> **Arabic Typography**: Use modern sans-serif fonts like **Noto Sans Arabic** or **IBM Plex Sans Arabic** for body text to ensure clarity. For headings, traditional styles like **Amiri** or **Kufi** can add a touch of cultural heritage.

For detailed font recommendations and technical specifications, refer to `references/design-assets.md`.

### 3. Color and Symbolism

Colors in the Middle East carry significant cultural and spiritual weight [3]. Understanding these associations is vital for creating designs that resonate with the local audience.

| Color                 | Symbolism and Usage                                                    |
| :-------------------- | :--------------------------------------------------------------------- |
| **Green**             | Represents paradise and nature; widely used in religious and national contexts. |
| **Blue**              | Symbolizes protection and spirituality; often used in traditional patterns. |
| **Gold/Yellow**       | Represents wealth, luxury, and the desert sun; common in premium branding. |
| **Red**               | Can symbolize passion or caution; use with care in different regions.  |

### 4. Cultural Nuances and Imagery

Authenticity is key to building trust with Middle Eastern users [4]. This extends to the visual elements and overall user experience.

-   **Imagery**: Prioritize high-quality, local photography over generic stock images. Ensure that people depicted in photos reflect local dress codes and social norms.
-   **Patterns**: Incorporate subtle geometric or floral patterns (Arabesque) as backgrounds or accents to provide a sense of place.
-   **Modesty**: Be mindful of cultural sensitivities regarding clothing and social interactions in visual content.

## Workflow for Middle East Web Design

Follow these steps when tasked with creating or auditing a website for the Middle Eastern market:

1.  **Define the Region**: Determine if the target is the Gulf (e.g., UAE, Saudi Arabia) or the Levant (e.g., Lebanon, Jordan), as design preferences can vary.
2.  **Implement RTL**: Use CSS properties like `direction: rtl;` and `text-align: right;`. Ensure that the layout mirrors correctly across all screen sizes.
3.  **Select Typography**: Choose appropriate Arabic fonts and adjust font sizes and line heights for optimal readability.
4.  **Apply Color Palette**: Select a palette that aligns with the brand's goals and cultural context. Refer to `references/design-assets.md` for inspiration.
5.  **Curate Imagery**: Select culturally appropriate images and patterns that resonate with the local audience.
6.  **Test and Validate**: Verify the design with native speakers or local users to ensure cultural and linguistic accuracy.

## Additional Resources

-   **Design Assets**: See `references/design-assets.md` for specific color codes and font pairings.
-   **RTL Implementation**: Consult technical documentation for mirroring complex UI components like carousels and charts.

## References

[1] Medium. *Fundamentals of Right to Left UI Design for Middle Eastern Languages*. [https://medium.com/blackboard-design/fundamentals-of-right-to-left-ui-design-for-middle-eastern-languages-afa7663f66ed](https://medium.com/blackboard-design/fundamentals-of-right-to-left-ui-design-for-middle-eastern-languages-afa7663f66ed)
[2] Medium. *Web Design For Right-to-Left Languages: the Basics*. [https://medium.muz.li/web-design-for-right-to-left-languages-the-basics-287329d508cf](https://medium.muz.li/web-design-for-right-to-left-languages-the-basics-287329d508cf)
[3] ArchDaily. *The Symbolic Use of Color in Islamic Architecture*. [https://www.archdaily.com/1004972/the-symbolic-use-of-color-in-islamic-architecture](https://www.archdaily.com/1004972/the-symbolic-use-of-color-in-islamic-architecture)
[4] Ferpection. *UX: adapting and designing interfaces for the Middle East*. [https://blog.ferpection.com/en/ux-in-the-middle-east](https://blog.ferpection.com/en/ux-in-the-middle-east)
