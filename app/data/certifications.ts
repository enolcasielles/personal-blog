export interface Certification {
  name: string;
  date: string;
  issuer: string;
  url: string;
}

// Los nombres de los cursos son títulos propios: no se traducen.
export const certifications: Certification[] = [
  {
    name: 'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization',
    date: '2025',
    issuer: 'Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/ORKEPZL3T4TV',
  },
  {
    name: 'Docker and Kubernetes: The Complete Guide',
    date: '2024',
    issuer: 'Udemy',
    url: 'https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide',
  },
  {
    name: 'Arquitectura Hexagonal',
    date: '2023',
    issuer: 'Codely',
    url: 'https://pro.codely.com/library/arquitectura-hexagonal-31201/about/',
  },
  {
    name: 'Advanced React For Enterprise: React for senior engineers',
    date: '2022',
    issuer: 'Udemy',
    url: 'https://www.udemy.com/course/react-for-senior-engineers',
  },
  {
    name: 'Introduction to TensorFlow for Artificial Intelligence, Machine Learning, and Deep Learning',
    date: '2021',
    issuer: 'Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/4E9XQDSC4DW7',
  },
  {
    name: 'Neural Networks and Deep Learning',
    date: '2019',
    issuer: 'Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/Y24YMLR3G9MK',
  },
];
