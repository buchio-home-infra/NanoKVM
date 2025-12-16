import { useState, useEffect } from 'react';
import { Button, Divider, message } from 'antd';
import { ArrowLeftRight as ArrowLeftRightIcon } from 'lucide-react';
import axios from 'axios';

import { MenuItem } from '@/components/menu-item.tsx';
import { runScript } from '@/api/script.ts';

type KvmHostConfig = {
    label: string;
    script: string;
};

export const KvmSwitch = () => {

    const [currentHost, setCurrentHost] = useState(1);
    const [hosts, setHosts] = useState<KvmHostConfig[]>([
        { label: 'Host 1', script: '' },
        { label: 'Host 2', script: '' },
        { label: 'Host 3', script: '' },
        { label: 'Host 4', script: '' }
    ]);

    useEffect(() => {
        axios.get(`/kvm-hosts.json?t=${Date.now()}`)
            .then(response => {
                if (Array.isArray(response.data) && response.data.length === 4) {
                    // Start validation of structure
                    const isValid = response.data.every(item =>
                        typeof item === 'object' && item !== null && 'label' in item
                    );
                    if (isValid) {
                        setHosts(response.data);
                    }
                }
            })
            .catch(error => {
                console.log('Failed to load kvm-hosts.json, using defaults.', error);
            });
    }, []);

    function handleSwitch(hostId: number, index: number) {
        console.log(`Switching to Host ${hostId}`);
        setCurrentHost(hostId);

        const config = hosts[index];
        if (config && config.script) {
            runScript(config.script, 'background')
                .then(() => {
                    message.success(`Script ${config.script} triggered`);
                })
                .catch(error => {
                    message.error(`Failed to trigger script ${config.script}`);
                    console.error('Script execution failed:', error);
                });
        }
    }

    const icon = (
        <div className="h-[18px] w-[18px] text-neutral-300">
            <ArrowLeftRightIcon size={18} />
        </div>
    );

    const content = (
        <div className="min-w-[200px]">
            <div className="flex items-center justify-between px-1">
                <span className="text-base font-bold text-neutral-300">KVM Switch</span>
            </div>

            <Divider style={{ margin: '10px 0 15px 0' }} />

            <div className="flex flex-col space-y-2">
                {[1, 2, 3, 4].map((hostId, index) => (
                    <Button
                        key={hostId}
                        type={currentHost === hostId ? 'primary' : 'default'}
                        onClick={() => handleSwitch(hostId, index)}
                        block
                    >
                        {hosts[index]?.label || `Host ${hostId}`}
                    </Button>
                ))}
            </div>
        </div>
    );

    return <MenuItem title="KVM Switch" icon={icon} content={content} />;
};
