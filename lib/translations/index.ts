export type Language = 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'zh' | 'ja' | 'ko' | 'ar' | 'hi' | 'ru'

export interface Translations {
  // Common
  common: {
    loading: string
    save: string
    cancel: string
    delete: string
    edit: string
    close: string
    back: string
    next: string
    submit: string
    search: string
  }
  
  // Navigation
  nav: {
    features: string
    pricing: string
    dashboard: string
    signIn: string
    signUp: string
    getStarted: string
    profile: string
    logout: string
  }
  
  // Home Page
  home: {
    title: string
    subtitle: string
    description: string
    getStartedFree: string
    viewDashboard: string
    builtForEnterprises: string
    everythingYouNeed: string
    documentUpload: string
    documentUploadDesc: string
    intelligentQA: string
    intelligentQADesc: string
    enterpriseSecurity: string
    enterpriseSecurityDesc: string
    whyChoose: string
    instantAnswers: string
    instantAnswersDesc: string
    accurate: string
    accurateDesc: string
    easyIntegration: string
    easyIntegrationDesc: string
    scalable: string
    scalableDesc: string
    readyToTransform: string
    joinOrganizations: string
    startFreeTrial: string
  }
  
  // Auth
  auth: {
    signIn: string
    signUp: string
    email: string
    password: string
    confirmPassword: string
    fullName: string
    organizationName: string
    forgotPassword: string
    rememberMe: string
    dontHaveAccount: string
    alreadyHaveAccount: string
    createAccount: string
    accessKnowledge: string
    eachAccountBelongs: string
    passwordStrength: string
    weak: string
    medium: string
    strong: string
    passwordHint: string
  }
  
  // Dashboard
  dashboard: {
    title: string
    subtitle: string
    totalDocuments: string
    readyToQuery: string
    status: string
    active: string
    uploadDocuments: string
    askQuestions: string
    yourDocuments: string
    document: string
    documents: string
  }
  
  // Profile
  profile: {
    title: string
    subtitle: string
    personalInfo: string
    organization: string
    languageSupport: string
    preferredLanguage: string
    supportedLanguages: string
    organizationDesc: string
    languageDesc: string
    saveChanges: string
    saving: string
    savedSuccessfully: string
  }
  
  // Upload
  upload: {
    title: string
    description: string
    dragAndDrop: string
    or: string
    browseFiles: string
    supportedFormats: string
    uploading: string
    uploadedFiles: string
    remove: string
  }
  
  // Chat
  chat: {
    title: string
    description: string
    placeholder: string
    send: string
    noDocuments: string
    readyToAnswer: string
  }
}


