window.COURSE_CATALOG = {
  'aws-dva-c02': {
    id:'aws-dva-c02', route:'aws-dva-c03', provider:'AWS', code:'DVA-C03', color:'#ff9900', logo:'assets/course-logos/aws.png',
    title:'AWS Certified Developer – Associate', subtitle:'Desenvolva, proteja, implante e diagnostique aplicações AWS.',
    localized:{
      pt:{title:'AWS Certified Developer – Associate',subtitle:'Desenvolva, proteja, implante e diagnostique aplicações AWS.'},
      en:{title:'AWS Certified Developer – Associate',subtitle:'Develop, secure, deploy, and troubleshoot AWS applications.'},
      es:{title:'AWS Certified Developer – Associate',subtitle:'Desarrolla, protege, despliega y diagnostica aplicaciones AWS.'}
    },
    translationsGlobal:'DVA_TRANSLATIONS',packPrefix:'courses/aws-developer-associate/course-',availableLanguages:['pt','en','es'],storeKey:'dva-c02-developer-lab-v1',
    durationSeconds:130*60,questionCount:65,sequentialStudy:true,
    blueprint:[
      {id:'development',nameKey:'dvaDevelopment',weight:30,weightLabel:'30',count:20},
      {id:'security',nameKey:'dvaSecurity',weight:26,weightLabel:'26',count:17},
      {id:'deployment',nameKey:'dvaDeployment',weight:22,weightLabel:'22',count:14},
      {id:'troubleshooting',nameKey:'dvaTroubleshooting',weight:22,weightLabel:'22',count:14}
    ]
  },
  'aws-saa-c03': {
    id: 'aws-saa-c03', provider: 'AWS', code: 'SAA-C03', color: '#ff9900', logo: 'assets/course-logos/aws.png',
    title: 'AWS Certified Solutions Architect – Associate',
    subtitle: 'Arquitetura, segurança, resiliência, desempenho e custos na AWS.',
    localized: {
      pt: { title:'AWS Certified Solutions Architect – Associate', subtitle:'Arquitetura, segurança, resiliência, desempenho e custos na AWS.' },
      en: { title:'AWS Certified Solutions Architect – Associate', subtitle:'Architecture, security, resilience, performance, and cost optimization on AWS.' },
      es: { title:'AWS Certified Solutions Architect – Associate', subtitle:'Arquitectura, seguridad, resiliencia, rendimiento y optimización de costos en AWS.' }
    },
    translationsGlobal: 'COURSE_TRANSLATIONS', packPrefix: 'i18n/course-', availableLanguages:['pt','en','es'], storeKey: 'saa-c03-architect-lab-v1',
    durationSeconds: 130 * 60, questionCount: 65,
    blueprint: [
      { id:'secure', nameKey:'domainSecure', weight:30, weightLabel:'30', count:20 },
      { id:'resilient', nameKey:'domainResilient', weight:26, weightLabel:'26', count:17 },
      { id:'performance', nameKey:'domainPerformance', weight:24, weightLabel:'24', count:15 },
      { id:'cost', nameKey:'domainCost', weight:20, weightLabel:'20', count:13 }
    ]
  },
  'azure-az-104': {
    id: 'azure-az-104', provider: 'Microsoft Azure', code: 'AZ-104', color: '#0078d4', logo: 'assets/course-logos/microsoft-azure.png',
    title: 'Microsoft Certified: Azure Administrator Associate',
    subtitle: 'Administração prática de identidade, storage, compute, redes, monitoramento e recuperação.',
    localized: {
      pt: { title:'Microsoft Certified: Azure Administrator Associate', subtitle:'Administração prática de identidade, armazenamento, computação, redes, monitoramento e recuperação.' },
      en: { title:'Microsoft Certified: Azure Administrator Associate', subtitle:'Hands-on administration of identity, storage, compute, networking, monitoring, and recovery.' },
      es: { title:'Microsoft Certified: Azure Administrator Associate', subtitle:'Administración práctica de identidad, almacenamiento, proceso, redes, supervisión y recuperación.' }
    },
    translationsGlobal: 'AZ104_TRANSLATIONS', packPrefix: 'courses/az104/course-', availableLanguages:['pt','en','es'], storeKey: 'az-104-administrator-lab-v1',
    durationSeconds: 100 * 60, questionCount: 50,
    blueprint: [
      { id:'identity', nameKey:'azDomainIdentity', weight:23, weightLabel:'20–25', count:12 },
      { id:'storage', nameKey:'azDomainStorage', weight:18, weightLabel:'15–20', count:9 },
      { id:'compute', nameKey:'azDomainCompute', weight:23, weightLabel:'20–25', count:12 },
      { id:'network', nameKey:'azDomainNetwork', weight:18, weightLabel:'15–20', count:9 },
      { id:'monitor', nameKey:'azDomainMonitor', weight:13, weightLabel:'10–15', count:8 }
    ]
  }
};
