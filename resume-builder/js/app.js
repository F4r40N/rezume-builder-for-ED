/**
 * Основное приложение конструктора резюме
 * Реализация с использованием принципов ООП
 */

// ============================================
// Класс для управления данными резюме
// ============================================
class ResumeData {
    constructor() {
        this.personalInfo = {
            firstName: '',
            lastName: '',
            position: '',
            desiredSalary: '',
            citizenship: '',
            birthDate: '',
            city: '',
            phone: '',
            email: '',
            vk: '',
            telegram: '',
            portfolio: '',
            photo: null
        };
        
        this.aboutMe = '';
        this.hardSkills = '';
        this.softSkills = '';
        this.languages = '';
        this.achievements = '';
        this.hobbies = '';
        
        this.workExperience = [];
        this.education = [];
        this.additionalEducation = [];
        this.projectExperience = [];
        this.volunteering = [];
        this.publications = [];
    }
    
    /**
     * Обновление основной информации
     */
    updatePersonalInfo(field, value) {
        if (this.personalInfo.hasOwnProperty(field)) {
            this.personalInfo[field] = value;
        }
    }
    
    /**
     * Добавление опыта работы
     */
    addWorkExperience(item) {
        this.workExperience.push(item);
    }
    
    /**
     * Удаление опыта работы по индексу
     */
    removeWorkExperience(index) {
        this.workExperience.splice(index, 1);
    }
    
    /**
     * Добавление образования
     */
    addEducation(item) {
        this.education.push(item);
    }
    
    /**
     * Удаление образования по индексу
     */
    removeEducation(index) {
        this.education.splice(index, 1);
    }
    
    /**
     * Сериализация данных в JSON
     */
    toJSON() {
        return JSON.stringify(this, null, 2);
    }
    
    /**
     * Десериализация данных из JSON
     */
    static fromJSON(jsonString) {
        const data = JSON.parse(jsonString);
        const resumeData = new ResumeData();
        Object.assign(resumeData, data);
        return resumeData;
    }
}

// ============================================
// Класс для управления обрезкой изображений
// ============================================
class ImageCropper {
    constructor() {
        this.cropper = null;
        this.imageElement = document.getElementById('imageToCrop');
        this.modal = document.getElementById('cropModal');
        this.pendingFile = null;
    }
    
    /**
     * Инициализация обработчиков событий
     */
    initialize() {
        const uploadBtn = document.getElementById('uploadPhotoBtn');
        const photoInput = document.getElementById('photoInput');
        const closeBtn = document.getElementById('closeCropModal');
        const cancelBtn = document.getElementById('cancelCrop');
        const applyBtn = document.getElementById('applyCrop');
        
        uploadBtn.addEventListener('click', () => photoInput.click());
        photoInput.addEventListener('change', (event) => this.handleFileSelect(event));
        closeBtn.addEventListener('click', () => this.closeModal());
        cancelBtn.addEventListener('click', () => this.closeModal());
        applyBtn.addEventListener('click', () => this.applyCrop());
        
        // Закрытие модального окна при клике вне его области
        this.modal.addEventListener('click', (event) => {
            if (event.target === this.modal) {
                this.closeModal();
            }
        });
    }
    
    /**
     * Обработка выбора файла
     */
    handleFileSelect(event) {
        const file = event.target.files[0];
        if (!file || !file.type.startsWith('image/')) {
            alert('Пожалуйста, выберите изображение');
            return;
        }
        
        this.pendingFile = file;
        const reader = new FileReader();
        
        reader.onload = (e) => {
            this.imageElement.src = e.target.result;
            this.openModal();
        };
        
        reader.readAsDataURL(file);
    }
    
    /**
     * Открытие модального окна и инициализация Cropper
     */
    openModal() {
        this.modal.classList.add('active');
        
        // Уничтожение предыдущего экземпляра Cropper если он существует
        if (this.cropper) {
            this.cropper.destroy();
        }
        
        // Инициализация Cropper с пропорциями 1:1 для фото
        this.cropper = new Cropper(this.imageElement, {
            aspectRatio: 1,
            viewMode: 1,
            dragMode: 'move',
            autoCropArea: 1,
            restore: false,
            guides: true,
            center: true,
            highlight: false,
            cropBoxMovable: true,
            cropBoxResizable: true,
            toggleDragModeOnDblclick: false
        });
    }
    
    /**
     * Закрытие модального окна
     */
    closeModal() {
        this.modal.classList.remove('active');
        this.pendingFile = null;
        if (this.cropper) {
            this.cropper.destroy();
            this.cropper = null;
        }
    }
    
    /**
     * Применение обрезки и возврат результата
     */
    applyCrop() {
        if (!this.cropper) {
            return null;
        }
        
        // Получение обрезанного изображения в формате canvas
        const canvas = this.cropper.getCroppedCanvas({
            width: 300,
            height: 300,
            imageSmoothingEnabled: true,
            imageSmoothingQuality: 'high'
        });
        
        // Конвертация в Data URL
        const croppedImageURL = canvas.toDataURL('image/jpeg', 0.9);
        
        this.closeModal();
        
        // Сброс input файла
        const photoInput = document.getElementById('photoInput');
        photoInput.value = '';
        
        return croppedImageURL;
    }
}

// ============================================
// Класс для управления динамическими элементами формы
// ============================================
class DynamicFormManager {
    constructor() {
        this.templates = {
            workExperience: document.getElementById('workExperienceTemplate'),
            education: document.getElementById('educationTemplate'),
            additionalEducation: document.getElementById('additionalEducationTemplate'),
            projectExperience: document.getElementById('projectExperienceTemplate'),
            volunteering: document.getElementById('volunteeringTemplate'),
            publication: document.getElementById('publicationTemplate')
        };
        
        this.containers = {
            workExperience: document.getElementById('workExperienceContainer'),
            education: document.getElementById('educationContainer'),
            additionalEducation: document.getElementById('additionalEducationContainer'),
            projectExperience: document.getElementById('projectExperienceContainer'),
            volunteering: document.getElementById('volunteeringContainer'),
            publications: document.getElementById('publicationsContainer')
        };
        
        this.counters = {
            workExperience: 0,
            education: 0,
            additionalEducation: 0,
            projectExperience: 0,
            volunteering: 0,
            publications: 0
        };
    }
    
    /**
     * Инициализация обработчиков событий
     */
    initialize() {
        // Кнопки добавления элементов
        document.getElementById('addWorkExperience').addEventListener('click', () => 
            this.addItem('workExperience'));
        document.getElementById('addEducation').addEventListener('click', () => 
            this.addItem('education'));
        document.getElementById('addAdditionalEducation').addEventListener('click', () => 
            this.addItem('additionalEducation'));
        document.getElementById('addProjectExperience').addEventListener('click', () => 
            this.addItem('projectExperience'));
        document.getElementById('addVolunteering').addEventListener('click', () => 
            this.addItem('volunteering'));
        document.getElementById('addPublication').addEventListener('click', () => 
            this.addItem('publications'));
    }
    
    /**
     * Добавление нового элемента
     */
    addItem(type) {
        const template = this.templates[type];
        const container = this.containers[type];
        
        if (!template || !container) {
            console.error(`Шаблон или контейнер для ${type} не найден`);
            return;
        }
        
        // Клонирование шаблона
        const clone = template.content.cloneNode(true);
        const item = clone.querySelector('.dynamic-item');
        
        // Добавление уникального идентификатора
        const index = this.counters[type]++;
        item.dataset.index = index;
        item.dataset.type = type;
        
        // Добавление обработчика удаления
        const removeBtn = clone.querySelector('.remove-btn');
        removeBtn.addEventListener('click', () => {
            item.remove();
            this.reindexItems(type);
        });
        
        container.appendChild(item);
    }
    
    /**
     * Переиндексация элементов после удаления
     */
    reindexItems(type) {
        const container = this.containers[type];
        const items = container.querySelectorAll('.dynamic-item');
        items.forEach((item, index) => {
            item.dataset.index = index;
        });
    }
    
    /**
     * Сбор данных из динамических элементов
     */
    collectData(type) {
        const container = this.containers[type];
        const items = container.querySelectorAll('.dynamic-item');
        const data = [];
        
        items.forEach(item => {
            const itemData = {};
            
            // Сбор данных из всех полей внутри элемента
            const inputs = item.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                const className = input.className;
                const value = input.value.trim();
                if (value) {
                    itemData[className] = value;
                }
            });
            
            if (Object.keys(itemData).length > 0) {
                data.push(itemData);
            }
        });
        
        return data;
    }
    
    /**
     * Заполнение формы данными
     */
    populateData(type, items) {
        const container = this.containers[type];
        container.innerHTML = '';
        this.counters[type] = 0;
        
        items.forEach(itemData => {
            this.addItem(type);
            const lastItem = container.lastElementChild;
            
            Object.keys(itemData).forEach(key => {
                const input = lastItem.querySelector(`.${key}`);
                if (input) {
                    input.value = itemData[key];
                }
            });
        });
    }
}

// ============================================
// Класс для рендеринга резюме
// ============================================
class ResumeRenderer {
    constructor(resumeData) {
        this.data = resumeData;
        this.container = document.getElementById('resumeContent');
        this.currentTemplate = 'classic';
    }
    
    /**
     * Рендеринг резюме с выбранным шаблоном
     */
    render(templateName = 'classic') {
        this.currentTemplate = templateName;
        this.container.className = `resume-template ${templateName}`;
        this.container.innerHTML = '';
        
        switch (templateName) {
            case 'classic':
                this.renderClassic();
                break;
            case 'modern':
                this.renderModern();
                break;
            case 'minimal':
                this.renderMinimal();
                break;
            default:
                this.renderClassic();
        }
    }
    
    /**
     * Форматирование текста со списком (разделение по строкам)
     */
    formatList(text) {
        if (!text) return '';
        const lines = text.split('\n').filter(line => line.trim());
        return lines.map(line => `<li>${line.trim()}</li>`).join('');
    }
    
    /**
     * Создание HTML для контактной информации
     */
    createContactItem(label, value, isLink = false, linkPrefix = '') {
        if (!value) return '';
        const displayValue = isLink ? value.replace(linkPrefix, '') : value;
        return `
            <div class="contact-item">
                <span class="contact-label">${label}:</span>
                ${isLink ? `<a href="${linkPrefix}${value}" class="portfolio-link" target="_blank">${displayValue}</a>` : `<span>${displayValue}</span>`}
            </div>
        `;
    }
    
    /**
     * Рендеринг классического шаблона (двухколоночный)
     */
    renderClassic() {
        const { personalInfo } = this.data;
        const fullName = `${personalInfo.firstName} ${personalInfo.lastName}`.trim();
        
        const html = `
            <div class="resume-sidebar">
                <div class="resume-header">
                    ${personalInfo.photo ? 
                        `<img src="${personalInfo.photo}" alt="Фото" class="resume-photo">` : 
                        '<div class="resume-photo"></div>'
                    }
                    ${fullName ? `<h1 class="name-title">${fullName}</h1>` : ''}
                    ${personalInfo.position ? `<p class="position-title">${personalInfo.position}</p>` : ''}
                </div>
                
                <div class="sidebar-section">
                    <h2 class="section-title">Контакты</h2>
                    ${this.createContactItem('Телефон', personalInfo.phone)}
                    ${this.createContactItem('E-mail', personalInfo.email)}
                    ${this.createContactItem('VK', personalInfo.vk)}
                    ${this.createContactItem('Telegram', personalInfo.telegram)}
                    ${personalInfo.portfolio ? 
                        `<div class="contact-item">
                            <span class="contact-label">Портфолио:</span>
                            <a href="${personalInfo.portfolio}" class="portfolio-link" target="_blank">ССЫЛКА НА ПОРТФОЛИО</a>
                        </div>` : ''
                    }
                </div>
                
                <div class="sidebar-section">
                    <h2 class="section-title">Личная информация</h2>
                    ${this.createContactItem('Гражданство', personalInfo.citizenship)}
                    ${this.createContactItem('Дата рождения', personalInfo.birthDate)}
                    ${this.createContactItem('Город', personalInfo.city)}
                </div>
                
                <div class="sidebar-section">
                    <h2 class="section-title">Языки</h2>
                    ${this.data.languages ? `<ul class="skill-list">${this.formatList(this.data.languages)}</ul>` : ''}
                </div>
                
                <div class="sidebar-section">
                    <h2 class="section-title">Soft Skills</h2>
                    ${this.data.softSkills ? `<ul class="skill-list">${this.formatList(this.data.softSkills)}</ul>` : ''}
                </div>
                
                ${this.data.hobbies ? `
                <div class="sidebar-section">
                    <h2 class="section-title">Хобби</h2>
                    <ul class="hobby-list">${this.formatList(this.data.hobbies)}</ul>
                </div>` : ''}
            </div>
            
            <div class="resume-main">
                ${personalInfo.desiredSalary ? `
                <div class="main-section">
                    <p><strong>Желаемая зарплата:</strong> ${personalInfo.desiredSalary}</p>
                </div>` : ''}
                
                ${this.data.aboutMe ? `
                <div class="main-section">
                    <h2 class="section-title">Обо мне</h2>
                    <p class="about-text">${this.data.aboutMe}</p>
                </div>` : ''}
                
                <div class="main-section">
                    <h2 class="section-title">Hard Skills</h2>
                    ${this.data.hardSkills ? `<ul class="skill-list">${this.formatList(this.data.hardSkills)}</ul>` : ''}
                </div>
                
                ${this.renderExperienceSection()}
                ${this.renderEducationSection()}
                ${this.renderAdditionalEducationSection()}
                
                ${this.data.achievements ? `
                <div class="main-section">
                    <h2 class="section-title">Достижения</h2>
                    <ul class="achievement-list">${this.formatList(this.data.achievements)}</ul>
                </div>` : ''}
                
                ${this.renderProjectsSection()}
                ${this.renderVolunteeringSection()}
                ${this.renderPublicationsSection()}
            </div>
        `;
        
        this.container.innerHTML = html;
    }
    
    /**
     * Рендеринг современного шаблона
     */
    renderModern() {
        const { personalInfo } = this.data;
        const fullName = `${personalInfo.firstName} ${personalInfo.lastName}`.trim();
        
        const html = `
            <div class="resume-header">
                ${personalInfo.photo ? 
                    `<img src="${personalInfo.photo}" alt="Фото" class="resume-photo">` : 
                    '<div class="resume-photo"></div>'
                }
                <div class="header-info">
                    ${fullName ? `<h1 class="name-title">${fullName}</h1>` : ''}
                    ${personalInfo.position ? `<p class="position-title">${personalInfo.position}</p>` : ''}
                    ${personalInfo.desiredSalary ? `<p><strong>Желаемая зарплата:</strong> ${personalInfo.desiredSalary}</p>` : ''}
                    
                    <div class="contacts-grid">
                        ${this.createContactItem('Телефон', personalInfo.phone)}
                        ${this.createContactItem('E-mail', personalInfo.email)}
                        ${this.createContactItem('VK', personalInfo.vk)}
                        ${this.createContactItem('Telegram', personalInfo.telegram)}
                        ${this.createContactItem('Гражданство', personalInfo.citizenship)}
                        ${this.createContactItem('Дата рождения', personalInfo.birthDate)}
                        ${this.createContactItem('Город', personalInfo.city)}
                        ${personalInfo.portfolio ? 
                            `<div class="contact-item">
                                <span class="contact-label">Портфолио:</span>
                                <a href="${personalInfo.portfolio}" class="portfolio-link" target="_blank">ССЫЛКА</a>
                            </div>` : ''
                        }
                    </div>
                </div>
            </div>
            
            <div class="resume-body">
                ${this.data.aboutMe ? `
                <div class="section">
                    <h2 class="section-title">Обо мне</h2>
                    <p class="about-text">${this.data.aboutMe}</p>
                </div>` : ''}
                
                <div class="section">
                    <h2 class="section-title">Hard Skills</h2>
                    ${this.data.hardSkills ? `<ul class="skill-list">${this.formatList(this.data.hardSkills)}</ul>` : ''}
                </div>
                
                <div class="section">
                    <h2 class="section-title">Soft Skills</h2>
                    ${this.data.softSkills ? `<ul class="skill-list">${this.formatList(this.data.softSkills)}</ul>` : ''}
                </div>
                
                <div class="section">
                    <h2 class="section-title">Языки</h2>
                    ${this.data.languages ? `<ul class="skill-list">${this.formatList(this.data.languages)}</ul>` : ''}
                </div>
                
                ${this.renderExperienceSection()}
                ${this.renderEducationSection()}
                ${this.renderAdditionalEducationSection()}
                
                ${this.data.achievements ? `
                <div class="section">
                    <h2 class="section-title">Достижения</h2>
                    <ul class="achievement-list">${this.formatList(this.data.achievements)}</ul>
                </div>` : ''}
                
                ${this.renderProjectsSection()}
                ${this.renderVolunteeringSection()}
                ${this.renderPublicationsSection()}
                
                ${this.data.hobbies ? `
                <div class="section">
                    <h2 class="section-title">Хобби</h2>
                    <ul class="hobby-list">${this.formatList(this.data.hobbies)}</ul>
                </div>` : ''}
            </div>
        `;
        
        this.container.innerHTML = html;
    }
    
    /**
     * Рендеринг минималистичного шаблона
     */
    renderMinimal() {
        const { personalInfo } = this.data;
        const fullName = `${personalInfo.firstName} ${personalInfo.lastName}`.trim();
        
        const html = `
            <div class="resume-header">
                <div class="header-content">
                    <div class="header-text">
                        ${fullName ? `<h1 class="name-title">${fullName}</h1>` : ''}
                        ${personalInfo.position ? `<p class="position-title">${personalInfo.position}</p>` : ''}
                        
                        <div class="contacts-list">
                            ${personalInfo.phone ? `<div class="contact-item"><span class="contact-label">Телефон:</span> ${personalInfo.phone}</div>` : ''}
                            ${personalInfo.email ? `<div class="contact-item"><span class="contact-label">E-mail:</span> ${personalInfo.email}</div>` : ''}
                            ${personalInfo.city ? `<div class="contact-item"><span class="contact-label">Город:</span> ${personalInfo.city}</div>` : ''}
                            ${personalInfo.vk ? `<div class="contact-item"><span class="contact-label">VK:</span> ${personalInfo.vk}</div>` : ''}
                            ${personalInfo.telegram ? `<div class="contact-item"><span class="contact-label">Telegram:</span> ${personalInfo.telegram}</div>` : ''}
                            ${personalInfo.portfolio ? `<div class="contact-item"><span class="contact-label">Портфолио:</span> <a href="${personalInfo.portfolio}" class="portfolio-link" target="_blank">ССЫЛКА</a></div>` : ''}
                        </div>
                    </div>
                    
                    ${personalInfo.photo ? 
                        `<img src="${personalInfo.photo}" alt="Фото" class="resume-photo">` : 
                        '<div class="resume-photo"></div>'
                    }
                </div>
            </div>
            
            <div class="resume-body">
                ${personalInfo.desiredSalary ? `
                <div class="section">
                    <p><strong>Желаемая зарплата:</strong> ${personalInfo.desiredSalary}</p>
                </div>` : ''}
                
                ${this.data.aboutMe ? `
                <div class="section">
                    <h2 class="section-title">Обо мне</h2>
                    <p class="about-text">${this.data.aboutMe}</p>
                </div>` : ''}
                
                <div class="section">
                    <h2 class="section-title">Hard Skills</h2>
                    ${this.data.hardSkills ? `<ul class="skill-list">${this.formatList(this.data.hardSkills)}</ul>` : ''}
                </div>
                
                <div class="section">
                    <h2 class="section-title">Soft Skills</h2>
                    ${this.data.softSkills ? `<ul class="skill-list">${this.formatList(this.data.softSkills)}</ul>` : ''}
                </div>
                
                <div class="section">
                    <h2 class="section-title">Языки</h2>
                    ${this.data.languages ? `<ul class="skill-list">${this.formatList(this.data.languages)}</ul>` : ''}
                </div>
                
                ${this.renderExperienceSection()}
                ${this.renderEducationSection()}
                ${this.renderAdditionalEducationSection()}
                
                ${this.data.achievements ? `
                <div class="section">
                    <h2 class="section-title">Достижения</h2>
                    <ul class="achievement-list">${this.formatList(this.data.achievements)}</ul>
                </div>` : ''}
                
                ${this.renderProjectsSection()}
                ${this.renderVolunteeringSection()}
                ${this.renderPublicationsSection()}
                
                ${this.data.hobbies ? `
                <div class="section">
                    <h2 class="section-title">Хобби</h2>
                    <ul class="hobby-list">${this.formatList(this.data.hobbies)}</ul>
                </div>` : ''}
            </div>
        `;
        
        this.container.innerHTML = html;
    }
    
    /**
     * Рендеринг секции опыта работы
     */
    renderExperienceSection() {
        if (!this.data.workExperience || this.data.workExperience.length === 0) return '';
        
        const items = this.data.workExperience.map(exp => `
            <div class="experience-item">
                <h3 class="item-title">${exp.position || ''}</h3>
                <p class="item-subtitle">${exp.company || ''}</p>
                <p class="item-period">${exp.period || ''} ${exp.duration ? `| ${exp.duration}` : ''}</p>
                ${exp.description ? `
                <div class="item-description">
                    <ul>${this.formatList(exp.description)}</ul>
                </div>` : ''}
            </div>
        `).join('');
        
        return `
            <div class="section">
                <h2 class="section-title">Опыт работы</h2>
                ${items}
            </div>
        `;
    }
    
    /**
     * Рендеринг секции образования
     */
    renderEducationSection() {
        if (!this.data.education || this.data.education.length === 0) return '';
        
        const items = this.data.education.map(edu => `
            <div class="education-item">
                <h3 class="item-title">${edu.institution || ''}</h3>
                <p class="item-period">${edu.period || ''}</p>
                ${edu.program ? `<p class="item-description">${edu.program}</p>` : ''}
            </div>
        `).join('');
        
        return `
            <div class="section">
                <h2 class="section-title">Образование</h2>
                ${items}
            </div>
        `;
    }
    
    /**
     * Рендеринг секции дополнительного образования
     */
    renderAdditionalEducationSection() {
        if (!this.data.additionalEducation || this.data.additionalEducation.length === 0) return '';
        
        const items = this.data.additionalEducation.map(edu => `
            <div class="education-item">
                <h3 class="item-title">${edu.courseName || ''}</h3>
                <p class="item-subtitle">${edu.organization || ''}</p>
                <p class="item-period">${edu.period || ''}</p>
                ${edu.skills ? `<p class="item-description">${edu.skills}</p>` : ''}
            </div>
        `).join('');
        
        return `
            <div class="section">
                <h2 class="section-title">Дополнительное образование</h2>
                ${items}
            </div>
        `;
    }
    
    /**
     * Рендеринг секции проектов
     */
    renderProjectsSection() {
        if (!this.data.projectExperience || this.data.projectExperience.length === 0) return '';
        
        const items = this.data.projectExperience.map(project => `
            <div class="project-item">
                <h3 class="item-title">${project.projectName || ''}</h3>
                <p class="item-subtitle">${project.organization || ''}</p>
                <p class="item-period">${project.period || ''}</p>
                ${project.description ? `<p class="item-description">${project.description}</p>` : ''}
            </div>
        `).join('');
        
        return `
            <div class="section">
                <h2 class="section-title">Проектный опыт</h2>
                ${items}
            </div>
        `;
    }
    
    /**
     * Рендеринг секции волонтерства
     */
    renderVolunteeringSection() {
        if (!this.data.volunteering || this.data.volunteering.length === 0) return '';
        
        const items = this.data.volunteering.map(vol => `
            <div class="volunteering-item">
                <h3 class="item-title">${vol.organization || ''}</h3>
                <p class="item-period">${vol.period || ''}</p>
                ${vol.description ? `<p class="item-description">${vol.description}</p>` : ''}
            </div>
        `).join('');
        
        return `
            <div class="section">
                <h2 class="section-title">Волонтерство</h2>
                ${items}
            </div>
        `;
    }
    
    /**
     * Рендеринг секции публикаций
     */
    renderPublicationsSection() {
        if (!this.data.publications || this.data.publications.length === 0) return '';
        
        const items = this.data.publications.map(pub => `
            <div class="publication-item">
                <h3 class="item-title">${pub.title || ''}</h3>
                <p class="item-subtitle">${pub.publisher || ''}</p>
                <p class="item-period">${pub.date || ''}</p>
                ${pub.info ? `<p class="item-description">${pub.info}</p>` : ''}
            </div>
        `).join('');
        
        return `
            <div class="section">
                <h2 class="section-title">Опубликованные статьи</h2>
                ${items}
            </div>
        `;
    }
}

// ============================================
// Класс для экспорта в PDF
// ============================================
class PDFExporter {
    /**
     * Экспорт резюме в PDF формат
     */
    static export(element, filename = 'resume.pdf') {
        const options = {
            margin: 0,
            filename: filename,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { 
                scale: 2,
                useCORS: true,
                letterRendering: true,
                allowTaint: true
            },
            jsPDF: { 
                unit: 'mm', 
                format: 'a4', 
                orientation: 'portrait'
            },
            pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        };
        
        return html2pdf().set(options).from(element).save();
    }
}

// ============================================
// Класс для управления черновиками
// ============================================
class DraftManager {
    static STORAGE_KEY = 'resume_draft';
    
    /**
     * Сохранение черновика в localStorage
     */
    static save(resumeData) {
        try {
            localStorage.setItem(this.STORAGE_KEY, resumeData.toJSON());
            return true;
        } catch (error) {
            console.error('Ошибка сохранения черновика:', error);
            return false;
        }
    }
    
    /**
     * Загрузка черновика из localStorage
     */
    static load() {
        try {
            const json = localStorage.getItem(this.STORAGE_KEY);
            if (json) {
                return ResumeData.fromJSON(json);
            }
            return null;
        } catch (error) {
            console.error('Ошибка загрузки черновика:', error);
            return null;
        }
    }
    
    /**
     * Проверка наличия черновика
     */
    static hasDraft() {
        return localStorage.getItem(this.STORAGE_KEY) !== null;
    }
    
    /**
     * Удаление черновика
     */
    static clear() {
        localStorage.removeItem(this.STORAGE_KEY);
    }
}

// ============================================
// Главный класс приложения
// ============================================
class ResumeBuilderApp {
    constructor() {
        this.resumeData = new ResumeData();
        this.imageCropper = new ImageCropper();
        this.formManager = new DynamicFormManager();
        this.renderer = new ResumeRenderer(this.resumeData);
        this.currentTemplate = 'classic';
    }
    
    /**
     * Инициализация приложения
     */
    initialize() {
        // Инициализация компонентов
        this.imageCropper.initialize();
        this.formManager.initialize();
        
        // Инициализация обработчиков событий формы
        this.initializeFormHandlers();
        
        // Инициализация переключателей шаблонов
        this.initializeTemplateSwitchers();
        
        // Инициализация кнопок действий
        this.initializeActionButtons();
        
        // Инициализация мобильного переключателя
        this.initializeMobileToggle();
        
        // Первичный рендеринг
        this.renderer.render(this.currentTemplate);
        
        // Попытка автозагрузки черновика
        if (DraftManager.hasDraft()) {
            console.log('Найден сохраненный черновик');
        }
    }
    
    /**
     * Инициализация обработчиков событий формы
     */
    initializeFormHandlers() {
        // Обработчики для основных полей
        const fields = document.querySelectorAll('[data-field]');
        fields.forEach(field => {
            field.addEventListener('input', (event) => {
                const fieldName = event.target.dataset.field;
                const value = event.target.value;
                this.resumeData.updatePersonalInfo(fieldName, value);
                this.renderer.render(this.currentTemplate);
            });
        });
        
        // Особые обработчики для текстовых областей
        const textareas = ['aboutMe', 'hardSkills', 'softSkills', 'languages', 'achievements', 'hobbies'];
        textareas.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('input', (event) => {
                    this.resumeData[event.target.id] = event.target.value;
                    this.renderer.render(this.currentTemplate);
                });
            }
        });
        
        // Обработчик для загруженного фото
        const photoInput = document.getElementById('photoInput');
        photoInput.addEventListener('change', () => {
            // Фото обрабатывается через ImageCropper
        });
        
        // Глобальный обработчик применения обрезки фото
        document.getElementById('applyCrop').addEventListener('click', () => {
            setTimeout(() => {
                const croppedImage = this.imageCropper.applyCrop();
                if (croppedImage) {
                    this.resumeData.personalInfo.photo = croppedImage;
                    this.renderer.render(this.currentTemplate);
                }
            }, 100);
        });
    }
    
    /**
     * Инициализация переключателей шаблонов
     */
    initializeTemplateSwitchers() {
        const templateButtons = document.querySelectorAll('.template-btn');
        templateButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Удаление активного класса у всех кнопок
                templateButtons.forEach(btn => btn.classList.remove('active'));
                
                // Добавление активного класса текущей кнопке
                button.classList.add('active');
                
                // Обновление текущего шаблона
                this.currentTemplate = button.dataset.template;
                
                // Перерисовка резюме
                this.renderer.render(this.currentTemplate);
            });
        });
    }
    
    /**
     * Инициализация кнопок действий
     */
    initializeActionButtons() {
        // Кнопка сохранения черновика
        document.getElementById('saveDraft').addEventListener('click', () => {
            this.collectFormData();
            if (DraftManager.save(this.resumeData)) {
                alert('Черновик успешно сохранен!');
            } else {
                alert('Ошибка при сохранении черновика');
            }
        });
        
        // Кнопка загрузки черновика
        document.getElementById('loadDraft').addEventListener('click', () => {
            const draft = DraftManager.load();
            if (draft) {
                this.resumeData = draft;
                this.populateFormFromData();
                this.renderer.render(this.currentTemplate);
                alert('Черновик успешно загружен!');
            } else {
                alert('Черновик не найден');
            }
        });
        
        // Кнопка экспорта в PDF
        document.getElementById('exportPdf').addEventListener('click', () => {
            this.collectFormData();
            this.renderer.render(this.currentTemplate);
            
            // Небольшая задержка для обновления DOM перед экспортом
            setTimeout(() => {
                const element = document.getElementById('resumeContent');
                const fileName = `${this.resumeData.personalInfo.lastName || 'resume'}.pdf`;
                PDFExporter.export(element, fileName);
            }, 100);
        });
    }
    
    /**
     * Инициализация мобильного переключателя
     */
    initializeMobileToggle() {
        const mobileToggle = document.getElementById('mobileToggle');
        const editorPanel = document.getElementById('editorPanel');
        
        mobileToggle.addEventListener('click', () => {
            editorPanel.classList.toggle('active');
            mobileToggle.textContent = editorPanel.classList.contains('active') ? 'Закрыть' : 'Редактировать';
        });
        
        // Кнопка скрытия редактора на десктопе
        const toggleEditor = document.getElementById('toggleEditor');
        toggleEditor.addEventListener('click', () => {
            editorPanel.style.transform = editorPanel.style.transform === 'translateX(-100%)' 
                ? 'translateX(0)' 
                : 'translateX(-100%)';
        });
    }
    
    /**
     * Сбор данных из формы в объект резюме
     */
    collectFormData() {
        // Сбор данных из динамических элементов
        this.resumeData.workExperience = this.formManager.collectData('workExperience');
        this.resumeData.education = this.formManager.collectData('education');
        this.resumeData.additionalEducation = this.formManager.collectData('additionalEducation');
        this.resumeData.projectExperience = this.formManager.collectData('projectExperience');
        this.resumeData.volunteering = this.formManager.collectData('volunteering');
        this.resumeData.publications = this.formManager.collectData('publications');
    }
    
    /**
     * Заполнение формы данными из объекта резюме
     */
    populateFormFromData() {
        // Заполнение основных полей
        Object.keys(this.resumeData.personalInfo).forEach(field => {
            const element = document.querySelector(`[data-field="${field}"]`);
            if (element && this.resumeData.personalInfo[field]) {
                element.value = this.resumeData.personalInfo[field];
            }
        });
        
        // Заполнение текстовых областей
        const textareas = ['aboutMe', 'hardSkills', 'softSkills', 'languages', 'achievements', 'hobbies'];
        textareas.forEach(id => {
            const element = document.getElementById(id);
            if (element && this.resumeData[id]) {
                element.value = this.resumeData[id];
            }
        });
        
        // Заполнение динамических элементов
        this.formManager.populateData('workExperience', this.resumeData.workExperience);
        this.formManager.populateData('education', this.resumeData.education);
        this.formManager.populateData('additionalEducation', this.resumeData.additionalEducation);
        this.formManager.populateData('projectExperience', this.resumeData.projectExperience);
        this.formManager.populateData('volunteering', this.resumeData.volunteering);
        this.formManager.populateData('publications', this.resumeData.publications);
    }
}

// ============================================
// Запуск приложения после загрузки DOM
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const app = new ResumeBuilderApp();
    app.initialize();
});
