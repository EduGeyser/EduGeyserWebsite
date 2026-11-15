import versions from '../data/versions.json';

export const Versions = {
    bedrock: () => versions.bedrock.supported,
    education: () => versions.education.supported,
    java: () => versions.java.supported,
};