document.addEventListener('DOMContentLoaded', () => {
     "use strict";
     const colorsButton = document.querySelectorAll('.color-circle');
     const ImageTitle = document.getElementById('colourTitle');
     colorsButton.forEach(button => {
          const { name, imagesrc, imgid } = button.dataset;
          if (ImageTitle) {
               if (button.classList.contains('active')) {
                    ImageTitle.innerText = name;
               }
          }
          let image;
          button.addEventListener('click', () => {
               if (imgid) { image = document.getElementById(imgid); }
               colorsButton.forEach(btn => btn.classList.remove('active'));
               button.classList.add('active');
               if (ImageTitle) {
                    ImageTitle.innerText = name;
               }
               if (imagesrc && image) {
                    image.setAttribute('src', imagesrc);
               }

          });
     });
     // set bottom header active tabs
     const bottomHeaderBottomLinks = document.querySelectorAll('.header-bottom-link');
     const removeActiveClass = () => {
          bottomHeaderBottomLinks.forEach(link => link.classList.remove('active'));
     };

     const setActiveLink = () => {
          const currentHash = window.location.hash;
          bottomHeaderBottomLinks.forEach(link => {
               if (link.getAttribute('href') === currentHash) {
                    link.classList.add('active');
               }
          });
     };
     setActiveLink();
     bottomHeaderBottomLinks.forEach(link => {
          link.addEventListener('click', () => {
               removeActiveClass();
               link.classList.add('active');
          });
     });

     window.addEventListener('hashchange', setActiveLink);

     // hide bottom header on scroll top
     let lastScrollTop = 100;
     const hideitem = document.getElementById('headerBottom');
     if (!hideitem) { return; }
     window.addEventListener('scroll', () => {
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
          if (scrollTop > lastScrollTop) {
               hideBottomheader();
          } else {
               hideitem.classList.remove('hide');
          }

          lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
     });
     function hideBottomheader() {
          hideitem.classList.add('hide');
     }

     // Accordion functionality
     const accordionToggles = document.querySelectorAll('.accordion-toggle');
     accordionToggles.forEach(toggle => {
          toggle.addEventListener('click', () => {
               const accordionItem = toggle.closest('.accordion-item');
               const content = accordionItem.querySelector('.accordion-content');
               const isOpen = toggle.getAttribute('aria-expanded') === 'true';
               const icon = toggle.querySelector('.accordion-icon');

               if (isOpen) {
                    // Close the item
                    content.style.maxHeight = '0';
                    content.style.marginTop = '0';
                    toggle.setAttribute('aria-expanded', 'false');
                    accordionItem.classList.remove('is-open');
                    if (icon) {
                         icon.style.transform = 'rotate(0deg)';
                    }
               } else {
                    // Close all other accordions
                    accordionToggles.forEach(otherToggle => {
                         if (otherToggle !== toggle && otherToggle.getAttribute('aria-expanded') === 'true') {
                              const otherItem = otherToggle.closest('.accordion-item');
                              const otherContent = otherItem.querySelector('.accordion-content');
                              const otherIcon = otherToggle.querySelector('.accordion-icon');
                              otherContent.style.maxHeight = '0';
                              otherContent.style.marginTop = '0';
                              otherToggle.setAttribute('aria-expanded', 'false');
                              otherItem.classList.remove('is-open');
                              if (otherIcon) {
                                   otherIcon.style.transform = 'rotate(0deg)';
                              }
                         }
                    });
                    // Open the item
                    content.style.maxHeight = content.scrollHeight + 'px';
                    content.style.marginTop = '24px';
                    toggle.setAttribute('aria-expanded', 'true');
                    accordionItem.classList.add('is-open');
                    if (icon) {
                         icon.style.transform = 'rotate(180deg)';
                    }
               }
          });
     });

     // Generate Table of Contents from headings
     const readingCard = document.querySelector('.reading-card');
     const tocContainer = document.getElementById('toc-container');
     
     if (readingCard && tocContainer) {
          const headings = readingCard.querySelectorAll('h4[id^="toc-"]');
          
          headings.forEach(heading => {
               const headingText = heading.textContent.trim();
               const headingId = heading.id;
               
               if (!headingId.includes('toc-container')) {
                    const listItem = document.createElement('p');
                    listItem.className = 'small';
                    
                    const link = document.createElement('a');
                    link.href = `#${headingId}`;
                    link.className = 'toc-link block text-black hover:text-[#8F8F8F]';
                    link.textContent = headingText;
                    link.addEventListener('click', (e) => {
                         e.preventDefault();
                         heading.scrollIntoView({ behavior: 'smooth' });
                    });
                    
                    listItem.appendChild(link);
                    tocContainer.appendChild(listItem);
               }
          });
     }

     // Modal functionality
     const modalTriggers = document.querySelectorAll('[data-modal]');
     const modals = document.querySelectorAll('.modal-overlay');

     modalTriggers.forEach(trigger => {
          trigger.addEventListener('click', (e) => {
               e.preventDefault();
               const modalId = trigger.getAttribute('data-modal');
               const modal = document.getElementById(modalId);
               if (modal) {
                    modal.classList.add('active');
                    document.body.style.overflow = 'hidden';
               }
          });
     });

     modals.forEach(modal => {
          const closeBtn = modal.querySelector('.modal-close');
          
          if (closeBtn) {
               closeBtn.addEventListener('click', () => {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
               });
          }

          modal.addEventListener('click', (e) => {
               if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
               }
          });
     });

     // Gallery functionality inside modal
     const galleryImages = [
          'img/s-1.png',
          'img/s-2.png',
          'img/s-3.png',
          'img/s-4.png',
          'img/s-5.png',
          'img/s-6.png'
     ];
     let currentImageIndex = 0;

     const mainGalleryImage = document.getElementById('mainGalleryImage');
     const galleryPrev = document.querySelector('.gallery-prev');
     const galleryNext = document.querySelector('.gallery-next');
     const galleryThumbnails = document.querySelectorAll('.gallery-thumbnail');

     const updateGallery = (index) => {
          currentImageIndex = (index + galleryImages.length) % galleryImages.length;
          mainGalleryImage.src = galleryImages[currentImageIndex];
          
          // Update active thumbnail
          galleryThumbnails.forEach(thumb => thumb.classList.remove('active'));
          galleryThumbnails[currentImageIndex].classList.add('active');
     };

     if (galleryPrev) {
          galleryPrev.addEventListener('click', () => {
               updateGallery(currentImageIndex - 1);
          });
     }

     if (galleryNext) {
          galleryNext.addEventListener('click', () => {
               updateGallery(currentImageIndex + 1);
          });
     }

     // Thumbnail click handler
     galleryThumbnails.forEach(thumbnail => {
          thumbnail.addEventListener('click', () => {
               const index = parseInt(thumbnail.getAttribute('data-index'));
               updateGallery(index);
          });
     });
});

