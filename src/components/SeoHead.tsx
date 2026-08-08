import React, { useEffect } from 'react';
import { INSTITUTE_INFO } from '../data/instituteData';

interface SeoHeadProps {
  activeTab: string;
  selectedCourseName?: string;
}

export const SeoHead: React.FC<SeoHeadProps> = ({ activeTab, selectedCourseName }) => {
  useEffect(() => {
    // Dynamic Page Title
    let pageTitle = `${INSTITUTE_INFO.name} Kakadeo Kanpur | Best Coaching for Class 9-12, JEE & NEET`;
    
    if (activeTab === 'courses') {
      pageTitle = `Courses & Fees | ${selectedCourseName || 'Class 9-12, JEE & NEET Coaching'} | ${INSTITUTE_INFO.name} Kanpur`;
    } else if (activeTab === 'about') {
      pageTitle = `About Us | Best Coaching Institute in Kakadeo Kanpur | ${INSTITUTE_INFO.name}`;
    } else if (activeTab === 'faculty') {
      pageTitle = `Expert IITian & Ph.D Faculty in Kanpur | ${INSTITUTE_INFO.name} Kakadeo`;
    } else if (activeTab === 'results') {
      pageTitle = `Top Board & Entrance Exam Results 2024-25 | ${INSTITUTE_INFO.name} Kanpur`;
    } else if (activeTab === 'testimonials') {
      pageTitle = `Student & Parent Reviews | ${INSTITUTE_INFO.name} Kakadeo Kanpur`;
    } else if (activeTab === 'contact') {
      pageTitle = `Contact Us & Address | Coaching Institute in Kakadeo Kanpur | Phone & Map`;
    }

    document.title = pageTitle;

    // Meta Description Update
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      `Apex Coaching Institute Kanpur in Kakadeo offers top quality coaching for Class 9, 10, 11, 12 CBSE/UP Board, JEE Main and NEET UG. Expert faculty, small batches, verified results. Call +91 98390 12345.`
    );

    // Schema.org Local Business JSON-LD
    const jsonLdData = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": INSTITUTE_INFO.name,
      "alternateName": "Apex Kanpur",
      "description": INSTITUTE_INFO.aboutSummary,
      "url": window.location.origin,
      "telephone": INSTITUTE_INFO.contact.primaryPhone,
      "email": INSTITUTE_INFO.contact.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": INSTITUTE_INFO.address.street,
        "addressLocality": INSTITUTE_INFO.address.city,
        "addressRegion": "Uttar Pradesh",
        "postalCode": INSTITUTE_INFO.address.pincode,
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 26.478951,
        "longitude": 80.297491
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "07:00",
          "closes": "20:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Sunday"],
          "opens": "08:00",
          "closes": "13:30"
        }
      ],
      "sameAs": [
        INSTITUTE_INFO.googleMapsDirectUrl
      ]
    };

    let scriptTag = document.getElementById('json-ld-schema') as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-schema';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.text = JSON.stringify(jsonLdData);

  }, [activeTab, selectedCourseName]);

  return null;
};
