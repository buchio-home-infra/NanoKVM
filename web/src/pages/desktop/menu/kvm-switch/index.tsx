import { useState, useEffect } from 'react';
import { Button, Divider } from 'antd';
import { ArrowLeftRight as ArrowLeftRightIcon } from 'lucide-react';
import axios from 'axios';

import { MenuItem } from '@/components/menu-item.tsx';

export const KvmSwitch = () => {

    const [currentHost, setCurrentHost] = useState(1);
    const [hostNames, setHostNames] = useState<string[]>(['Host 1', 'Host 2', 'Host 3', 'Host 4']);

    useEffect(() => {
        axios.get('/kvm-hosts.json')
            .then(response => {
                if (Array.isArray(response.data) && response.data.length === 4) {
                    setHostNames(response.data);
                }
            })
            .catch(error => {
                console.log('Failed to load kvm-hosts.json, using defaults.', error);
            });
    }, []);

    function handleSwitch(hostId: number) {
        console.log(`Switching to Host ${hostId}`);
        setCurrentHost(hostId);
        // TODO: Implement backend call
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
                        onClick={() => handleSwitch(hostId)}
                        block
                    >
                        {hostNames[index]}
                    </Button>
                ))}
            </div>
        </div>
    );

    return <MenuItem title="KVM Switch" icon={icon} content={content} />;
};
