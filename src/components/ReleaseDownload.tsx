import { faFileArrowDown, faBook } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Column, Columns } from './Columns';
import { Grid } from './Grid';

/** The release fields this component reads. GitHub and Codeberg return the same ones. */
interface Release {
    tag_name: string;
    html_url: string;
    published_at: string;
    body: string;
}

interface ReleaseFile {
    label: React.ReactNode;
    /** Name of the file in the release, for example "EduGeyser-Velocity.jar". */
    file: string;
    /** GitHub repository that releases the file, when it is not `repository` of the component. */
    repository?: string;
}

interface ReleaseDownloadProps {
    /** GitHub repository as "owner/name". The download buttons link to its latest release. */
    repository: string;
    /** Codeberg mirror of the repository as "owner/name". */
    mirror?: string;
    description?: React.ReactNode;
    setup?: string;
    files: ReleaseFile[];
    /** Shown after the release name, for example the supported Minecraft versions. */
    versions?: string;
}

/**
 * Downloads for a project that publishes its builds as GitHub releases.
 *
 * The download buttons do not depend on any API: GitHub redirects
 * `releases/latest/download/<file>` to the file in the latest release.
 * The release name, date and notes are added once the latest release is known.
 */
export const ReleaseDownload: React.FC<ReleaseDownloadProps> = ({ repository, mirror, description, setup, files, versions }) => {
    const [release, setRelease] = useState<Release>();

    useEffect(() => {
        let cancelled = false;
        fetchLatestRelease(repository, mirror).then(latest => {
            if (!cancelled) {
                setRelease(latest);
            }
        });
        return () => {
            cancelled = true;
        };
    }, [repository, mirror]);

    return (
        <div>
            <p>{description}</p>
            <Columns>
                <Column>
                    <h3>{release ? `${release.tag_name} · ${new Date(release.published_at).toLocaleDateString()}` : 'Latest release'}{versions && ` (${versions})`}:</h3>
                    <Grid elementsPerRow={2} gap="8px">
                        { setup &&
                            <a href={setup} className='no-underline setup-button large-button'>
                                <b><FontAwesomeIcon icon={faBook}/> Setup Instructions</b>
                            </a>
                        }
                        {
                            files.map(({ label, file, repository: fileRepository = repository }) => {
                                return (
                                    <a href={`https://github.com/${fileRepository}/releases/latest/download/${file}`} key={file} className='no-underline download-button large-button'>
                                        <b>{label}</b>
                                        <div>
                                            <FontAwesomeIcon icon={faFileArrowDown}/> {file}
                                        </div>
                                    </a>
                                )
                            })
                        }
                    </Grid>
                    { mirror &&
                        <p className='release-mirror'>Also available on <a href={`https://codeberg.org/${mirror}/releases`}>Codeberg</a>.</p>
                    }
                </Column>
                <Column>
                    <h3>Release Notes:</h3>
                    { release &&
                        <div className='release-notes'>
                            <ReactMarkdown>{releaseNotes(release.body)}</ReactMarkdown>
                        </div>
                    }
                    <a href={release?.html_url ?? `https://github.com/${repository}/releases/latest`}>{release ? 'View this release' : 'View the latest release'}</a>
                </Column>
            </Columns>
        </div>
    );
};

/**
 * Asks GitHub for the latest release, then the Codeberg mirror.
 *
 * GitHub answers only 60 requests per hour from one address without a login,
 * which a network that shares one address can use up.
 */
async function fetchLatestRelease(repository: string, mirror?: string): Promise<Release | undefined> {
    const urls = [`https://api.github.com/repos/${repository}/releases/latest`];
    if (mirror) {
        urls.push(`https://codeberg.org/api/v1/repos/${mirror}/releases/latest`);
    }

    for (const url of urls) {
        try {
            const response = await fetch(url);
            if (response.ok) {
                const release: Release = await response.json();
                return release;
            }
        } catch (error) {
            console.error(`Failed to fetch the latest release from ${url}:`, error);
        }
    }
    return undefined;
}

/** The release text without the collapsed commit list that the EduGeyser release workflow adds at the end. */
function releaseNotes(body: string): string {
    return body.split('<details')[0].replace(/\s*-{3,}\s*$/, '').trim();
}
