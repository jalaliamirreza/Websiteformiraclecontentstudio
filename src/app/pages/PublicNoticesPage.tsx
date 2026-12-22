import { motion } from "motion/react";

export function PublicNoticesPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-indigo-50 to-white py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 mb-4">
              Corporate Information
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-gray-900">
              Public Notices
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-gray-200 bg-white p-8 md:p-12 shadow-sm"
          >
            <p className="text-lg leading-relaxed text-gray-600">
              Miracle Content Studio is committed to transparency and providing
              accessible information regarding its corporate activities.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              This page serves as a section for publishing corporate notices and
              announcements, where applicable.
            </p>

            <div className="mt-12 border-t border-gray-100 pt-8">
              <h2 className="text-2xl font-semibold text-gray-900">
                Notice Board
              </h2>
              <p className="mt-5 rounded-xl bg-gray-50 px-6 py-5 text-gray-600 leading-relaxed">
                There are currently no public notices or corporate announcements
                available.
              </p>
              <p className="mt-6 text-sm leading-relaxed text-gray-500">
                Any future notices will be published on this page in accordance
                with applicable laws and regulations.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
