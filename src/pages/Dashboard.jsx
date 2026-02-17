import { memo } from "react"
import {
  DollarSign,
  Users,
  ShoppingCart,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import OrdersTable from "@/components/Layout/OrdersTable"


const stats = [
  {
    title: "Total Revenue",
    value: "$123,563",
    icon: DollarSign,
    trend: "+12.5%",
    trendUp: true,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
  },
  {
    title: "Active Users",
    value: "2,350",
    icon: Users,
    trend: "+8.2%",
    trendUp: true,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "Total Orders",
    value: "1,245",
    icon: ShoppingCart,
    trend: "+5.4%",
    trendUp: true,
    color: "text-pink-600",
    bg: "bg-pink-100",
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    icon: Eye,
    trend: "-1.1%",
    trendUp: false,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
]
const revenueData = [
  { month: "Jan", revenue: 40000, expenses: 22400 },
  { month: "Feb", revenue: 30900, expenses: 13998 },
  { month: "Mar", revenue: 38900, expenses: 28600 },
  { month: "Apr", revenue: 47080, expenses: 31908 },
  { month: "May", revenue: 50090, expenses: 41800 },
  { month: "Jun", revenue: 53990, expenses: 23500 },
  { month: "Jul", revenue: 56090, expenses: 30300 },
  { month: "Aug", revenue: 44940, expenses: 28900 },
  { month: "Sep", revenue: 55200, expenses: 40000 },
  { month: "Oct", revenue: 72400, expenses: 48000 },
  { month: "Nov", revenue: 69900, expenses: 38000 },
  { month: "Dec", revenue: 52300, expenses: 50000 },
]

const slaesByCategory = [
  { category: "Electronics", sales: "45%" },
  { category: "Clothings", sales: "30%" },
  { category: "Books", sales: "15%" },
  { category: "Others", sales: "10%" }
]

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card
              key={index}
              className="group relative overflow-hidden border-none bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground text-gray-600">
                  {stat.title}
                </CardTitle>
                <div
                  className={`p-3 rounded-xl ${stat.bg} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>

              <CardContent>
                <div className="text-3xl font-bold tracking-tight">
                  {stat.value}
                </div>

                <div className="flex items-center mt-2 text-sm font-medium">
                  {stat.trendUp ? (
                    <ArrowUpRight className="w-4 h-4 mr-1 text-emerald-600" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 mr-1 text-orange-600" />
                  )}

                  <span
                    className={
                      stat.trendUp
                        ? "text-emerald-600"
                        : "text-orange-600"
                    }
                  >
                    {stat.trend}
                  </span>
                  <span className="ml-2 text-muted-foreground text-gray-500">
                    from last month
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="mt-7">
        <div className="flex gap-6">

          {/* Card 1 */}
          <Card className="border-none bg-white shadow-sm w-[100vw]">
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                {/* Left Side */}
                <div>
                  <h2 className="text-2xl font-semibold">
                    Revenue Overview
                  </h2>
                  <p className="text-sm text-gray-500 font-medium">
                    Monthly revenue and expenses
                  </p>
                </div>

                {/* Right Side */}
                <div className="flex gap-4 text-sm font-medium text-gray-500">
                  <span>Revenue</span>
                  <span>Expenses</span>
                </div>

              </div>
            </CardHeader>

            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>

                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      axisLine={false}
                    />

                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      ticks={[0, 25000, 50000, 75000, 100000]}
                      tickFormatter={(value) => `$${value / 1000}k`}

                    />

                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid #e5e7eb",
                      }}
                    />


                    <Bar
                      dataKey="revenue"
                      fill="#10b981"
                      radius={[6, 6, 0, 0]}
                    />

                    <Bar
                      dataKey="expenses"
                      fill="#3b82f6"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Card 2 */}
          <Card className="border-none bg-white shadow-sm">
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                <div>
                  <h2 className="text-2xl font-semibold">
                    Sales by Category
                  </h2>
                  <p className="text-sm text-gray-500">
                    Product distribution
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, quo.
                Facere temporibus perferendis dolorem recusandae dolore.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-7">
        <div className="flex gap-6">

          {/* Card 1 */}
          <Card className="border-none bg-white shadow-sm w-[100vw]">
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                {/* Left Side */}
                <div>
                  <h2 className="text-2xl font-semibold">
                    Revenue Overview
                  </h2>
                  <p className="text-sm text-gray-500 font-medium">
                    Latest customer orders
                  </p>
                </div>

                {/* Right Side */}
                <div className="flex gap-4 text-sm font-medium text-gray-500">
                  <span className="text-blue-700">View all</span>
                </div>

              </div>
            </CardHeader>

            <CardContent>
              <div className="w-full">
                <OrdersTable />
              </div>
            </CardContent>
          </Card>

          {/* Card 2 */}
          <Card className="border-none bg-white shadow-sm">
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                <div>
                  <h2 className="text-2xl font-semibold">
                    Sales by Category
                  </h2>
                  <p className="text-sm text-gray-500">
                    Product distribution
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, quo.
                Facere temporibus perferendis dolorem recusandae dolore.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default memo(Dashboard)
