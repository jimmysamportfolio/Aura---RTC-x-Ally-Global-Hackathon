

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Users, GraduationCap, School, MapPin, Shield, Home, Heart, BookOpen, DollarSign, RefreshCw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface EventMetrics {
  individualsReached: number;
  preventionScholarships: number;
  schoolsReached: number;
  communitiesEngaged: number;
  makwaLeadersTrained: number;
  safeSchooling: number;
  universityScholarships: number;
  vocationalTraining: number;
  traumaInformedCare: number;
  safeHomes: number;
  newSurvivors: number;
  traumaStaff: number;
  totalStaff: number;
  counselling: number;
  financialAssistance: number;
  familyReintegration: number;
  repatriated: number;
}

interface EventData {
  month: string;
  year: string;
  metrics: EventMetrics;
  photos: string[];
}

const EventDashboard = () => {
  const { t } = useLanguage();
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [customMonth, setCustomMonth] = useState<string>('');
  const [customYear, setCustomYear] = useState<string>('');

  // Sample event data - in a real app, this would come from a database
  const sampleEvents: EventData[] = [
    {
      month: '01',
      year: '2024',
      metrics: {
        individualsReached: 1250,
        preventionScholarships: 45,
        schoolsReached: 12,
        communitiesEngaged: 8,
        makwaLeadersTrained: 23,
        safeSchooling: 156,
        universityScholarships: 18,
        vocationalTraining: 34,
        traumaInformedCare: 89,
        safeHomes: 12,
        newSurvivors: 7,
        traumaStaff: 15,
        totalStaff: 28,
        counselling: 203,
        financialAssistance: 67,
        familyReintegration: 34,
        repatriated: 12
      },
      photos: ['012024_1.jpg', '012024_2.jpg', '012024_3.jpg']
    },
    {
      month: '02',
      year: '2024',
      metrics: {
        individualsReached: 1180,
        preventionScholarships: 38,
        schoolsReached: 11,
        communitiesEngaged: 7,
        makwaLeadersTrained: 19,
        safeSchooling: 142,
        universityScholarships: 15,
        vocationalTraining: 29,
        traumaInformedCare: 76,
        safeHomes: 11,
        newSurvivors: 5,
        traumaStaff: 14,
        totalStaff: 26,
        counselling: 187,
        financialAssistance: 58,
        familyReintegration: 29,
        repatriated: 9
      },
      photos: ['022024_1.jpg', '022024_2.jpg']
    }
  ];

  const getCurrentEvent = (): EventData | null => {
    if (selectedEvent === 'custom') {
      return {
        month: customMonth,
        year: customYear,
        metrics: {
          individualsReached: 0,
          preventionScholarships: 0,
          schoolsReached: 0,
          communitiesEngaged: 0,
          makwaLeadersTrained: 0,
          safeSchooling: 0,
          universityScholarships: 0,
          vocationalTraining: 0,
          traumaInformedCare: 0,
          safeHomes: 0,
          newSurvivors: 0,
          traumaStaff: 0,
          totalStaff: 0,
          counselling: 0,
          financialAssistance: 0,
          familyReintegration: 0,
          repatriated: 0
        },
        photos: []
      };
    }
    return sampleEvents.find(event => `${event.month}${event.year}` === selectedEvent) || null;
  };

  const currentEvent = getCurrentEvent();

  const formatMonthYear = (month: string, year: string) => {
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const MetricCard = ({ 
    title, 
    value, 
    icon: Icon, 
    description, 
    color = 'bg-blue-500' 
  }: {
    title: string;
    value: number;
    icon: React.ComponentType<{ className?: string }>;
    description?: string;
    color?: string;
  }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="w-4 h-4 text-white" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value.toLocaleString()}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Event Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            {t('events.selection.title')}
          </CardTitle>
          <CardDescription>
            {t('events.selection.description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="event-select">{t('events.selection.title')}</Label>
              <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                <SelectTrigger>
                  <SelectValue placeholder={t('events.select.placeholder')} />
                </SelectTrigger>
                <SelectContent>
                  {sampleEvents.map(event => (
                    <SelectItem key={`${event.month}${event.year}`} value={`${event.month}${event.year}`}>
                      {formatMonthYear(event.month, event.year)}
                    </SelectItem>
                  ))}
                  <SelectItem value="custom">{t('events.custom.date')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {selectedEvent === 'custom' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="custom-month">{t('events.month.label')}</Label>
                  <Input
                    id="custom-month"
                    type="month"
                    value={customMonth}
                    onChange={(e) => setCustomMonth(e.target.value)}
                    placeholder="MM"
                  />
                </div>
                <div>
                  <Label htmlFor="custom-year">{t('events.year.label')}</Label>
                  <Input
                    id="custom-year"
                    type="number"
                    value={customYear}
                    onChange={(e) => setCustomYear(e.target.value)}
                    placeholder="YYYY"
                    min="2020"
                    max="2030"
                  />
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {currentEvent && (
        <>
          {/* Event Header */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                {selectedEvent === 'custom' 
                  ? `Custom Event - ${customMonth}/${customYear}`
                  : formatMonthYear(currentEvent.month, currentEvent.year)
                }
              </CardTitle>
              <CardDescription>
                {t('admin.events.description')}
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title={t('metrics.individuals.reached')}
              value={currentEvent.metrics.individualsReached}
              icon={Users}
              color="bg-blue-500"
              description={t('metrics.individuals.reached.desc')}
            />
            <MetricCard
              title={t('metrics.prevention.scholarships')}
              value={currentEvent.metrics.preventionScholarships}
              icon={GraduationCap}
              color="bg-green-500"
              description={t('metrics.prevention.scholarships.desc')}
            />
            <MetricCard
              title={t('metrics.schools.reached')}
              value={currentEvent.metrics.schoolsReached}
              icon={School}
              color="bg-purple-500"
              description={t('metrics.schools.reached.desc')}
            />
            <MetricCard
              title={t('metrics.communities.engaged')}
              value={currentEvent.metrics.communitiesEngaged}
              icon={MapPin}
              color="bg-orange-500"
              description={t('metrics.communities.engaged.desc')}
            />
          </div>

          {/* Training and Education Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <MetricCard
              title={t('metrics.makwa.leaders')}
              value={currentEvent.metrics.makwaLeadersTrained}
              icon={Shield}
              color="bg-indigo-500"
            />
            <MetricCard
              title={t('metrics.safe.schooling')}
              value={currentEvent.metrics.safeSchooling}
              icon={School}
              color="bg-teal-500"
            />
            <MetricCard
              title={t('metrics.university.scholarships')}
              value={currentEvent.metrics.universityScholarships}
              icon={GraduationCap}
              color="bg-emerald-500"
            />
            <MetricCard
              title={t('metrics.vocational.training')}
              value={currentEvent.metrics.vocationalTraining}
              icon={BookOpen}
              color="bg-cyan-500"
            />
            <MetricCard
              title={t('metrics.trauma.care')}
              value={currentEvent.metrics.traumaInformedCare}
              icon={Heart}
              color="bg-pink-500"
            />
            <MetricCard
              title={t('metrics.safe.homes')}
              value={currentEvent.metrics.safeHomes}
              icon={Home}
              color="bg-amber-500"
            />
          </div>

          {/* Support and Care Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title={t('metrics.new.survivors')}
              value={currentEvent.metrics.newSurvivors}
              icon={Heart}
              color="bg-red-500"
            />
            <MetricCard
              title={t('metrics.trauma.staff')}
              value={currentEvent.metrics.traumaStaff}
              icon={Users}
              color="bg-blue-600"
            />
            <MetricCard
              title={t('metrics.total.staff')}
              value={currentEvent.metrics.totalStaff}
              icon={Users}
              color="bg-gray-500"
            />
            <MetricCard
              title={t('metrics.counselling')}
              value={currentEvent.metrics.counselling}
              icon={Heart}
              color="bg-purple-600"
            />
          </div>

          {/* Financial and Reintegration Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <MetricCard
              title={t('metrics.financial.assistance')}
              value={currentEvent.metrics.financialAssistance}
              icon={DollarSign}
              color="bg-green-600"
            />
            <MetricCard
              title={t('metrics.family.reintegration')}
              value={currentEvent.metrics.familyReintegration}
              icon={Home}
              color="bg-blue-700"
            />
            <MetricCard
              title={t('metrics.repatriated')}
              value={currentEvent.metrics.repatriated}
              icon={RefreshCw}
              color="bg-orange-600"
            />
          </div>

          {/* Photos Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {t('events.photos.title')} ({currentEvent.photos.length})
              </CardTitle>
              <CardDescription>
                {t('events.photos.description').replace('{month}', formatMonthYear(currentEvent.month, currentEvent.year).split(' ')[0]).replace('{year}', currentEvent.year)}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {currentEvent.photos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentEvent.photos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <div className="aspect-square bg-muted rounded-lg border-2 border-dashed border-border flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-2xl mb-2">📸</div>
                          <div className="text-sm text-muted-foreground">{photo}</div>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all rounded-lg flex items-center justify-center">
                        <Button variant="secondary" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          {t('events.view.photo')}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <div className="text-4xl mb-4">📸</div>
                  <p>{t('events.no.photos')}</p>
                  <p className="text-sm">{t('events.photos.format')}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {!currentEvent && selectedEvent && (
        <Card>
          <CardContent className="text-center py-8">
            <div className="text-4xl mb-4">📊</div>
            <p className="text-muted-foreground">Select an event to view metrics and data</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default EventDashboard;
