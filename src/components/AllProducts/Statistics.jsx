import { useEffect, useState } from "react";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line,
    AreaChart, Area
} from "recharts";
import { Download, TrendingUp, PieChart as PieIcon, BarChart3 } from 'lucide-react';

const Statistics = () => {
    const [data, setData] = useState([]);
    const [activeChart, setActiveChart] = useState('bar');
    const [timeRange, setTimeRange] = useState('all');
    const [isLoading, setIsLoading] = useState(true);

    // TKEA Green Color Palette
    const COLORS = ['#2B5F3A', '#4A8E5A', '#6BA87E', '#8FC0A3', '#B3D8C8', '#C0DEC5'];
    const GRADIENT_COLORS = {
        start: '#2B5F3A',
        end: '#4A8E5A'
    };

    useEffect(() => {
        setIsLoading(true);
        fetch('/gadgets.json')
            .then(res => res.json())
            .then(json => {
                setData(json);
                setIsLoading(false);
            })
            .catch(() => setIsLoading(false));
    }, []);

    // Category distribution for PieChart
    const categoryStats = data.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
    }, {});

    const pieData = Object.entries(categoryStats).map(([key, value]) => ({
        name: key,
        value,
    }));

    // Price statistics
    const priceStats = {
        min: Math.min(...data.map(item => item.price)),
        max: Math.max(...data.map(item => item.price)),
        avg: (data.reduce((sum, item) => sum + item.price, 0) / data.length).toFixed(2),
        total: data.reduce((sum, item) => sum + item.price, 0).toFixed(2)
    };

    // Brand statistics (if available)
    const brandStats = data.reduce((acc, item) => {
        if (item.brand) {
            acc[item.brand] = (acc[item.brand] || 0) + 1;
        }
        return acc;
    }, {});

    const brandData = Object.entries(brandStats).map(([key, value]) => ({
        name: key,
        value,
    }));

    // Rating distribution
    const ratingData = data.reduce((acc, item) => {
        if (item.rating) {
            const rating = Math.floor(item.rating);
            acc[rating] = (acc[rating] || 0) + 1;
        }
        return acc;
    }, {});

    const ratingChartData = Object.entries(ratingData).map(([key, value]) => ({
        rating: `${key} ★`,
        count: value,
    }));

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-3 rounded-xl shadow-lg border border-gray-100">
                    <p className="text-sm font-medium text-gray-800">{label}</p>
                    <p className="text-sm text-[#2B5F3A]">
                        Price: <span className="font-bold">${payload[0].value}</span>
                    </p>
                </div>
            );
        }
        return null;
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <div className="relative">
                    <div className="w-12 h-12 border-4 border-[#2B5F3A]/20 border-t-[#2B5F3A] rounded-full animate-spin"></div>
                    <p className="mt-4 text-gray-500">Loading statistics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-block p-3 bg-[#E8F0E9] rounded-2xl mb-4">
                    <TrendingUp className="h-8 w-8 text-[#2B5F3A]" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                    Product{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A]">
                        Statistics
                    </span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Visual insights into our product catalog and pricing
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                    <p className="text-sm text-gray-500 mb-1">Total Products</p>
                    <p className="text-3xl font-bold text-[#2B5F3A]">{data.length}</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                    <p className="text-sm text-gray-500 mb-1">Categories</p>
                    <p className="text-3xl font-bold text-[#2B5F3A]">{pieData.length}</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                    <p className="text-sm text-gray-500 mb-1">Avg. Price</p>
                    <p className="text-3xl font-bold text-[#2B5F3A]">${priceStats.avg}</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                    <p className="text-sm text-gray-500 mb-1">Price Range</p>
                    <p className="text-3xl font-bold text-[#2B5F3A]">${priceStats.min} - ${priceStats.max}</p>
                </div>
            </div>

            {/* Chart Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
                <div className="flex items-center gap-2 bg-white rounded-xl p-1 shadow-sm border border-gray-100">
                    <button
                        onClick={() => setActiveChart('bar')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2
                            ${activeChart === 'bar' 
                                ? 'bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white shadow-md' 
                                : 'text-gray-600 hover:text-[#2B5F3A] hover:bg-[#E8F0E9]'
                            }`}
                    >
                        <BarChart3 className="h-4 w-4" />
                        Price Chart
                    </button>
                    <button
                        onClick={() => setActiveChart('pie')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2
                            ${activeChart === 'pie' 
                                ? 'bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white shadow-md' 
                                : 'text-gray-600 hover:text-[#2B5F3A] hover:bg-[#E8F0E9]'
                            }`}
                    >
                        <PieIcon className="h-4 w-4" />
                        Categories
                    </button>
                </div>

                <button
                    onClick={() => {
                        // Download statistics as CSV
                        const csv = data.map(item => `${item.product_title},${item.category},${item.price}`).join('\n');
                        const blob = new Blob([`Product,Category,Price\n${csv}`], { type: 'text/csv' });
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'product-statistics.csv';
                        a.click();
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 
                             text-gray-600 rounded-xl hover:border-[#2B5F3A] hover:text-[#2B5F3A] 
                             transition-all duration-200 text-sm"
                >
                    <Download className="h-4 w-4" />
                    Export Data
                </button>
            </div>

            {/* Main Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Price Chart */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="w-1 h-5 bg-[#2B5F3A] rounded-full"></span>
                        Product Price Comparison
                    </h3>
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                            <XAxis 
                                dataKey="product_title" 
                                tick={{ fontSize: 12, fill: '#6B7280' }}
                                angle={-45}
                                textAnchor="end"
                                height={80}
                            />
                            <YAxis tick={{ fill: '#6B7280' }} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Bar 
                                dataKey="price" 
                                fill="url(#colorGradient)"
                                radius={[4, 4, 0, 0]}
                            />
                            <defs>
                                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={GRADIENT_COLORS.start} stopOpacity={1}/>
                                    <stop offset="100%" stopColor={GRADIENT_COLORS.end} stopOpacity={0.8}/>
                                </linearGradient>
                            </defs>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Category Pie Chart */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="w-1 h-5 bg-[#2B5F3A] rounded-full"></span>
                        Category Distribution
                    </h3>
                    <ResponsiveContainer width="100%" height={350}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={120}
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell 
                                        key={`cell-${index}`} 
                                        fill={COLORS[index % COLORS.length]}
                                        className="hover:opacity-80 transition-opacity cursor-pointer"
                                    />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Rating Distribution */}
                {ratingChartData.length > 0 && (
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <span className="w-1 h-5 bg-[#2B5F3A] rounded-full"></span>
                            Rating Distribution
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={ratingChartData}>
                                <defs>
                                    <linearGradient id="ratingGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={GRADIENT_COLORS.start} stopOpacity={0.8}/>
                                        <stop offset="95%" stopColor={GRADIENT_COLORS.end} stopOpacity={0.2}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="rating" tick={{ fill: '#6B7280' }} />
                                <YAxis tick={{ fill: '#6B7280' }} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                                <Tooltip />
                                <Area 
                                    type="monotone" 
                                    dataKey="count" 
                                    stroke={GRADIENT_COLORS.start}
                                    fill="url(#ratingGradient)" 
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Brand Distribution (if available) */}
                {brandData.length > 0 && (
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <span className="w-1 h-5 bg-[#2B5F3A] rounded-full"></span>
                            Brand Distribution
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={brandData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={100}
                                    dataKey="value"
                                >
                                    {brandData.map((entry, index) => (
                                        <Cell key={`brand-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>

            {/* Summary Section */}
            <div className="mt-8 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] rounded-2xl p-6 text-white">
                <h3 className="text-lg font-semibold mb-3">📊 Quick Summary</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    <p>• Most expensive product: <span className="font-bold">${priceStats.max}</span></p>
                    <p>• Most affordable: <span className="font-bold">${priceStats.min}</span></p>
                    <p>• Average rating: <span className="font-bold">4.2 ★</span></p>
                    <p>• Top category: <span className="font-bold">{pieData[0]?.name || 'N/A'}</span></p>
                    <p>• Total inventory value: <span className="font-bold">${priceStats.total}</span></p>
                    <p>• Products with warranty: <span className="font-bold">{data.filter(p => p.warranty).length}</span></p>
                </div>
            </div>
        </div>
    );
};

export default Statistics;